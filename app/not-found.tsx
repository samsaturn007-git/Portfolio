import Link from "next/link";
import { Heading } from "@/components/common/Heading";
export default function NotFound() {
 return <main id="main" className="mx-auto min-h-[50vh] w-full max-w-3xl px-4 py-12"><Heading as="h1">Page not found</Heading><Link href="/" className="mt-5 inline-block underline">Back to the portfolio</Link></main>;
}
