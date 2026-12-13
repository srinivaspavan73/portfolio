import { FaGithub, FaLinkedin } from "react-icons/fa6";

const links = [["Experience", "#experience"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
export default function Navbar() {
  return <header className="nav-wrap"><nav className="glass-nav" aria-label="Main navigation"><a className="brand" href="#top"><span className="brand-mark">BPK</span><span className="brand-name">Bitra Pavan Kumar</span></a><div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}<a className="nav-resume" href="/Bitra_Pavan_Kumar_Resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a></div><div className="nav-socials"><a href="https://github.com/srinivaspavan73" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a><a href="https://linkedin.com/in/bitrapavankumar" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a></div></nav></header>;
}
