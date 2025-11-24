"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


export default function Navbar() {
const path = usePathname();


return (
<nav className="navbar">
<Link href="/historia" className={path === "/historia" ? "active" : ""}>
Historia
</Link>


<Link href="/lugares" className={path === "/lugares" ? "active" : ""}>
Lugares
</Link>


<Link href="/transporte" className={path === "/transporte" ? "active" : ""}>
Transporte
</Link>
</nav>
);
}