import cpteImage from "@/app/hieraci/badges/cpte.png";
import ciseImage from "@/app/hieraci/badges/cise.png";
import mcpImage from "@/app/hieraci/badges/mcp.png";
import mcsaImage from "@/app/hieraci/badges/MCSA.png";
import ccnaImage from "@/app/hieraci/badges/ccna.png";
import jpkImage from "@/app/hieraci/badges/jpk.png";
import ciscoImage from "@/app/hieraci/badges/cisco-1.png";
import mcaImage from "@/app/hieraci/badges/mca.png";
import basedImage from "@/app/hieraci/badges/base.png";
import scrollImage from "@/app/hieraci/badges/scroll.png";

export interface Certification {
    name: string;
    icon: string;
}

export const CERTIFICATIONS: Certification[] = [
    { name: "CPTE", icon: cpteImage.src },
    { name: "CISE", icon: ciseImage.src },
    { name: "CCNA Security", icon: ccnaImage.src },
    { name: "MCSA", icon: mcsaImage.src },
    { name: "MCP", icon: mcpImage.src },
    { name: "JPK", icon: jpkImage.src },
    { name: "Cisco Specialist", icon: ciscoImage.src },
    { name: "Microsoft Associate", icon: mcaImage.src },
    { name: "Based SEA", icon: basedImage.src },
    { name: "Scroll Hacker", icon: scrollImage.src },
];
