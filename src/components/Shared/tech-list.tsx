import {
  siNextdotjs, siReact, siNodedotjs, siLaravel, siWordpress, siVercel,
  siShopify, siBigcommerce, siWoocommerce, siStripe, siPaypal,
  siEthereum, siSolidity, siSolana, siPolkadot, siPostgresql,
  siDocker, siGraphql, siZapier, siWeb3dotjs,
  siGoogleanalytics, siGooglesearchconsole,
  siTypescript, siTailwindcss, siPhp, siMysql, siPython, siMongodb, siRedis, siKubernetes,
  siRazorpay, siMailchimp, siAlgolia, siSquare,
  siEthers, siChainlink, siIpfs, siRust,
  siGoogletagmanager, siSemrush, siLighthouse, siCloudflare,
  siHubspot, siAirtable, siFirebase, siSupabase,
  siJavascript, siBootstrap, siJquery, siHtml5, siCss, siElementor,
} from "simple-icons";
import { Badge } from "@/components/ui/badge";

type Icon = { title: string; hex: string; path: string };

/** Display name → official brand mark. Names without a mark fall back to a neutral monogram. */
const ICONS: Record<string, Icon> = {
  "Next.js": siNextdotjs,
  "React": siReact,
  "Node.js": siNodedotjs,
  "Laravel": siLaravel,
  "WordPress": siWordpress,
  "Vercel": siVercel,
  "Shopify": siShopify,
  "BigCommerce": siBigcommerce,
  "WooCommerce": siWoocommerce,
  "Stripe": siStripe,
  "PayPal": siPaypal,
  "Ethereum": siEthereum,
  "Solidity": siSolidity,
  "Solana": siSolana,
  "Polkadot": siPolkadot,
  "PostgreSQL": siPostgresql,
  "Docker": siDocker,
  "GraphQL": siGraphql,
  "Zapier": siZapier,
  "Web3.js": siWeb3dotjs,
  "Analytics": siGoogleanalytics,
  "Search Console": siGooglesearchconsole,
  "TypeScript": siTypescript,
  "Tailwind CSS": siTailwindcss,
  "PHP": siPhp,
  "MySQL": siMysql,
  "Python": siPython,
  "MongoDB": siMongodb,
  "Redis": siRedis,
  "Kubernetes": siKubernetes,
  "Razorpay": siRazorpay,
  "Mailchimp": siMailchimp,
  "Algolia": siAlgolia,
  "Square": siSquare,
  "Ethers": siEthers,
  "Chainlink": siChainlink,
  "IPFS": siIpfs,
  "Rust": siRust,
  "Google Tag Manager": siGoogletagmanager,
  "Semrush": siSemrush,
  "Lighthouse": siLighthouse,
  "Cloudflare": siCloudflare,
  "HubSpot": siHubspot,
  "Airtable": siAirtable,
  "Firebase": siFirebase,
  "Supabase": siSupabase,
  "JavaScript": siJavascript,
  "Bootstrap": siBootstrap,
  "jQuery": siJquery,
  "HTML": siHtml5,
  "CSS": siCss,
  "Elementor": siElementor,
};

/** The technologies used, each with its brand mark. */
export function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((name) => {
        const icon = ICONS[name];
        return (
          <li key={name}>
            <Badge variant="outline" className="h-10 border-border px-4 font-normal">
              {icon && (
                <svg viewBox="0 0 24 24" aria-hidden className="size-4!" fill="currentColor">
                  <path d={icon.path} />
                </svg>
              )}
              {name}
            </Badge>
          </li>
        );
      })}
    </ul>
  );
}
