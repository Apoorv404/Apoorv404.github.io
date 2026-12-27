import { FaGithub, FaLinkedin, FaHackerrank, FaMugHot } from "react-icons/fa";
import { SiBuymeacoffee, SiGeeksforgeeks, SiLeetcode } from "react-icons/si";

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/apoorv404", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/apoorv-jadhav404", icon: FaLinkedin },
  { label: "HackerRank", href: "https://www.hackerrank.com/profile/Apoorv404", icon: FaHackerrank },
  { label: "LeetCode", href: "https://leetcode.com/u/Apoorv404", icon: SiLeetcode },
  { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/apoorv404", icon: SiGeeksforgeeks },
];

export const supportLinks = [
  {
    label: "Buy Me a Chai",
    href: "https://buymeachai.in/apoorv",
    icon: FaMugHot,
    color: "#ffad66",
  },
  {
    label: "Buy Me a Coffee",
    href: "https://buymeacoffee.com/apoorvjadhav",
    icon: SiBuymeacoffee,
    color: "#ffdd00",
  },
];
