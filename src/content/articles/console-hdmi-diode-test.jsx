import { Note, Testers } from "../../components/Articles/blocks";
import { HDMI_PS4_FAT } from "../../components/HDMITester/HDMI_PS4_FAT";
import { HDMI_PS4_SLIM } from "../../components/HDMITester/HDMI_PS4_SLIM";
import { HDMI_PS4_PRO } from "../../components/HDMITester/HDMI_PS4_PRO";
import { HDMI_PS5_FAT } from "../../components/HDMITester/HDMI_PS5_FAT";
import { HDMI_PS5_PRO } from "../../components/HDMITester/HDMI_PS5_PRO";
import { HDMI_XBOX_ONE_FAT } from "../../components/HDMITester/HDMI_XBOX_ONE_FAT";
import { HDMI_XBOX_ONE_S } from "../../components/HDMITester/HDMI_XBOX_ONE_S";
import { HDMI_XBOX_ONE_X } from "../../components/HDMITester/HDMI_XBOX_ONE_X";
import { HDMI_XBOX_SERIES_S } from "../../components/HDMITester/HDMI_XBOX_SERIES_S";
import { HDMI_XBOX_SERIES_X } from "../../components/HDMITester/HDMI_XBOX_SERIES_X";
import { HDMI_PS3_FAT } from "../../components/HDMITester/HDMI_PS3_FAT";

export const meta = {
  title: "Console HDMI Port Diode Test",
  seoTitle: "Console HDMI Port Diode Test – Pin Readings",
  description:
    "Reference diode mode readings for checking HDMI ports on game consoles with an HDMI tester.",
  type: "diagnostics",
  platforms: ["playstation", "xbox"],
  appliesTo: ["PS3", "PS4", "PS5", "Xbox One", "Xbox Series X|S"],
  date: "2025-09-11",
  pinned: true,
  tools: ["HDMI diode tester and multimeter"],
};

export default function Article() {
  return (
    <>
      <Note>
        USB-C is reversible — when you connect the tester, the results may appear in the opposite
        order.
      </Note>
      <p>
        On the CUH-1116 (PS4 FAT), I noticed that PIN 4 on the new HDMI shows red before the first
        console startup. After that, PIN 4 turns green on the tester.
      </p>
      <Testers>
        <HDMI_PS4_FAT />
        <HDMI_PS4_SLIM />
        <HDMI_PS4_PRO />
        <HDMI_PS5_FAT />
        <HDMI_PS5_PRO />
        <HDMI_XBOX_ONE_FAT />
        <HDMI_XBOX_ONE_S />
        <HDMI_XBOX_ONE_X />
        <HDMI_XBOX_SERIES_S />
        <HDMI_XBOX_SERIES_X />
        <HDMI_PS3_FAT />
      </Testers>
    </>
  );
}
