/*!
 * Controller communication adapted from dualshock-tools
 * https://github.com/dualshock-tools/dualshock-tools.github.io
 *
 * MIT License
 *
 * Copyright (c) 2024 the_al
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const SONY = 0x054c;

const MODELS = {
  0x05c4: { model: "DS4", name: "DualShock 4" },
  0x09cc: { model: "DS4", name: "DualShock 4" },
  0x0ce6: { model: "DS5", name: "DualSense" },
  0x0df2: { model: "EDGE", name: "DualSense Edge" },
};

export const DEVICE_FILTERS = Object.keys(MODELS).map((productId) => ({
  vendorId: SONY,
  productId: Number(productId),
}));

export const isSupportedDevice = (device) =>
  device.vendorId === SONY && Boolean(MODELS[device.productId]);

// ------------------------------- INPUT REPORTS (USB)
// [name, byte, bit mask]
const DS4_BUTTONS = [
  ["square", 4, 0x10], ["cross", 4, 0x20], ["circle", 4, 0x40], ["triangle", 4, 0x80],
  ["l1", 5, 0x01], ["r1", 5, 0x02], ["l2", 5, 0x04], ["r2", 5, 0x08],
  ["create", 5, 0x10], ["options", 5, 0x20], ["l3", 5, 0x40], ["r3", 5, 0x80],
  ["ps", 6, 0x01], ["touchpad", 6, 0x02],
];

const DS5_BUTTONS = [
  ["square", 7, 0x10], ["cross", 7, 0x20], ["circle", 7, 0x40], ["triangle", 7, 0x80],
  ["l1", 8, 0x01], ["r1", 8, 0x02], ["l2", 8, 0x04], ["r2", 8, 0x08],
  ["create", 8, 0x10], ["options", 8, 0x20], ["l3", 8, 0x40], ["r3", 8, 0x80],
  ["ps", 9, 0x01], ["touchpad", 9, 0x02], ["mute", 9, 0x04],
];

const EDGE_BUTTONS = [
  ...DS5_BUTTONS,
  ["fnLeft", 9, 0x10], ["fnRight", 9, 0x20],
  ["paddleLeft", 9, 0x40], ["paddleRight", 9, 0x80],
];

const LAYOUTS = {
  DS4: { buttons: DS4_BUTTONS, dpad: 4, triggers: [7, 8], imu: 12, touch: 34, battery: 29 },
  DS5: { buttons: DS5_BUTTONS, dpad: 7, triggers: [4, 5], imu: 15, touch: 32, battery: 52 },
  EDGE: { buttons: EDGE_BUTTONS, dpad: 7, triggers: [4, 5], imu: 15, touch: 32, battery: 52 },
};

function parseButtons(data, layout) {
  const buttons = {};
  layout.buttons.forEach(([name, byte, mask]) => {
    buttons[name] = (data.getUint8(byte) & mask) !== 0;
  });
  // The D-pad is a single 4-bit "hat" value
  const hat = data.getUint8(layout.dpad) & 0x0f;
  buttons.up = hat === 0 || hat === 1 || hat === 7;
  buttons.right = hat >= 1 && hat <= 3;
  buttons.down = hat >= 3 && hat <= 5;
  buttons.left = hat >= 5 && hat <= 7;
  return buttons;
}

// Stick positions (-1 to 1) and trigger travel (0 to 1), used by the graphics
function parseAnalog(data, layout) {
  const axis = (byte) => (data.getUint8(byte) - 127.5) / 127.5;
  return {
    sticks: { leftX: axis(0), leftY: axis(1), rightX: axis(2), rightY: axis(3) },
    triggers: layout.triggers.map((byte) => data.getUint8(byte) / 255),
  };
}

function parseImu(data, offset) {
  const read = (i, scale) => data.getInt16(offset + i, true) / scale;
  return {
    gyro: { x: read(0, 14.31), y: read(2, 14.31), z: read(4, 14.31) }, // degrees per second
    accel: { x: read(6, 8192), y: read(8, 8192), z: read(10, 8192) }, // g
  };
}

function parseTouch(data, offset) {
  return [0, 1].map((i) => {
    const base = offset + i * 4;
    const b0 = data.getUint8(base);
    const b1 = data.getUint8(base + 1);
    const b2 = data.getUint8(base + 2);
    const b3 = data.getUint8(base + 3);
    return {
      active: (b0 & 0x80) === 0,
      id: b0 & 0x7f,
      x: ((b2 & 0x0f) << 8) | b1,
      y: (b3 << 4) | (b2 >> 4),
    };
  });
}

function parseBatteryLow(data, model, offset) {
  const value = data.getUint8(offset);
  const level = value & 0x0f;
  if (model === "DS4") {
    const cable = (value >> 4) & 1;
    return !cable && level === 0;
  }
  return value >> 4 === 0 && level === 0;
}

// The controller reports the level in steps of 10%
function parseBattery(data, model, offset) {
  const value = data.getUint8(offset);
  const level = value & 0x0f;
  const percent = Math.min(level * 10 + 5, 100);
  if (model === "DS4") {
    const cable = (value >> 4) & 1;
    if (!cable) return { percent, state: "discharging" };
    if (level <= 10) return { percent, state: "charging" };
    return level === 11 ? { percent: 100, state: "full" } : { state: "error" };
  }
  const status = value >> 4;
  if (status === 0) return { percent, state: "discharging" };
  if (status === 1) return { percent, state: "charging" };
  return status === 2 ? { percent: 100, state: "full" } : { state: "error" };
}

// ------------------------------- CONTROLLER
export class SonyController {
  constructor(device) {
    Object.assign(this, MODELS[device.productId]);
    this.device = device;
    this.listeners = new Set();
    this.buttons = {};
    this.flags0 = 0;
    this.flags1 = 0;
    this.output = {};
    this.used = { triggers: false, lights: false };
  }

  // Resolves when the first report arrives. Rejects a Bluetooth connection.
  async open() {
    if (!this.device.opened) await this.device.open();
    const layout = LAYOUTS[this.model];

    await new Promise((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error("The controller is not sending data. Reconnect the cable.")),
        3000,
      );
      let checked = false;
      this.device.oninputreport = ({ data }) => {
        if (!checked) {
          checked = true;
          clearTimeout(timeout);
          if (data.byteLength !== 63) {
            reject(new Error("Bluetooth is not supported here. Connect the controller with a USB cable."));
            return;
          }
          resolve();
        }
        if (data.byteLength !== 63) return;
        this.buttons = parseButtons(data, layout);
        const sample = {
          buttons: this.buttons,
          ...parseAnalog(data, layout),
          touch: parseTouch(data, layout.touch),
          imu: parseImu(data, layout.imu),
          battery: parseBattery(data, this.model, layout.battery),
          batteryLow: parseBatteryLow(data, this.model, layout.battery),
        };
        this.listeners.forEach((listener) => listener(sample));
      };
    });

    await this.initOutput();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // ------------------------------- OUTPUT REPORTS
  async send(patch = {}, flags0 = 0, flags1 = 0) {
    Object.assign(this.output, patch);
    const o = this.output;
    const byte0 = this.flags0 | flags0;
    const byte1 = this.flags1 | flags1;
    this.flags0 = byte0 & ~flags0;
    this.flags1 = byte1 & ~flags1;

    let reportId;
    let report;
    if (this.model === "DS4") {
      reportId = 0x05;
      report = new Uint8Array(31);
      report.set([byte0, byte1, 0, o.rumbleRight || 0, o.rumbleLeft || 0, o.red || 0, o.green || 0, o.blue || 0]);
    } else {
      reportId = 0x02;
      report = new Uint8Array(47);
      report.set([byte0, byte1, o.rumbleRight || 0, o.rumbleLeft || 0, o.headphoneVolume || 0, o.speakerVolume || 0]);
      report[8] = o.muteLed || 0;
      report.set(o.rightTrigger || [0, 0, 0, 0], 10);
      report.set(o.leftTrigger || [0, 0, 0, 0], 21);
      report[43] = o.playerLights || 0;
      report.set([o.red || 0, o.green || 0, o.blue || 0], 44);
    }
    await this.device.sendReport(reportId, report);
  }

  async initOutput() {
    if (this.model === "DS4") {
      this.flags0 = 0x03;
    } else {
      this.flags1 = 0xf7;
    }
    await this.send({ red: 0, green: 0, blue: 255 });
  }

  // left = heavy motor, right = light motor (0-255)
  setVibration(left, right) {
    const patch = { rumbleLeft: left, rumbleRight: right };
    return this.send(patch, this.model === "DS4" ? 0x01 : 0x03);
  }

  // side: "left", "right" or null. Never both: the two triggers at full
  // resistance can overload the power chip of the controller.
  setTriggerResistance(side) {
    const HEAVY = [0x02, 20, 120, 255];
    const OFF = [0, 0, 0, 0];
    this.used.triggers = true;
    return this.send(
      {
        leftTrigger: side === "left" ? HEAVY : OFF,
        rightTrigger: side === "right" ? HEAVY : OFF,
      },
      0x0c,
    );
  }

  setLightbar(red, green, blue) {
    this.used.lights = true;
    if (this.model === "DS4") return this.send({ red, green, blue }, 0x02);
    return this.send({ red, green, blue }, 0, 0x04);
  }

  setPlayerLights(playerLights) {
    if (this.model === "DS4") return Promise.resolve();
    return this.send({ playerLights }, 0, 0x10);
  }

  // 0 = off, 1 = on, 2 = pulsing
  setMuteLed(muteLed) {
    if (this.model === "DS4") return Promise.resolve();
    return this.send({ muteLed }, 0, 0x01);
  }

  async resetLights() {
    await this.setLightbar(0, 0, 255);
    await this.setPlayerLights(0);
    await this.setMuteLed(0);
    this.used.lights = false;
  }

  sendCommand(data) {
    const reports = this.device.collections[0].featureReports;
    const items = reports.find((report) => report.reportId === 0x80)?.items;
    const payload = new Uint8Array(items?.[0]?.reportCount || data.length);
    payload.set(data.slice(0, payload.length));
    return this.device.sendFeatureReport(0x80, payload);
  }

  // DualSense only: battery voltage in volts, read with a factory test command.
  // Returns null if the controller does not answer.
  async readVoltage() {
    // The test tone uses the same command channel
    if (this.model === "DS4" || this.tonePlaying) return null;
    await this.sendCommand([4, 3]);
    for (let attempt = 0; attempt < 10; attempt++) {
      const reply = await this.device.receiveFeatureReport(0x81);
      // report id, device 4 (analog data), action 3 (battery), status 2 (done)
      if ([0x81, 4, 3, 2].every((byte, i) => reply.getUint8(i) === byte)) {
        const millivolts = reply.getUint16(4, true);
        return millivolts > 2500 && millivolts < 4600 ? millivolts / 1000 : null;
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    return null;
  }

  // DualSense only: the built-in test tone of the controller
  async playTone(target) {
    this.tonePlaying = true;
    await this.send({ headphoneVolume: 55, speakerVolume: 85 }, 0xb0);
    if (target === "headphones") {
      await this.sendCommand([6, 4, 0, 0, 0, 0, 4, 0, 6]);
    } else {
      await this.sendCommand([6, 4, 0, 0, 8]);
    }
    await this.sendCommand([6, 2, 1, 1, 0]);
  }

  async stopTone() {
    this.tonePlaying = false;
    await this.sendCommand([6, 2, 0, 1, 0]);
    await this.send({ speakerVolume: 0 }, 0xa0);
  }

  // Turn everything off before the connection is closed
  async shutdown() {
    this.listeners.clear();
    try {
      await this.setVibration(0, 0);
      if (this.used.triggers) await this.setTriggerResistance(null);
      if (this.used.lights) await this.resetLights();
      this.device.oninputreport = null;
      await this.device.close();
    } catch {
      // the controller has already been unplugged
    }
  }
}
