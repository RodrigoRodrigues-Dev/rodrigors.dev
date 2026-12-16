import Link from "next/link";

import { isFoundationPageEnabled } from "@/config/env";

export default function Home() {
  return (
    <main className="shell">
      <h1>Rodrigo Rodrigues</h1>
      <p>
        Desenvolvedor front-end. Esta página confirma a fundação da V2 e ainda
        não é a Home definitiva.
      </p>
      {isFoundationPageEnabled() ? (
        <p>
          <Link href="/dev/foundation">Verificação da fundação visual</Link>
        </p>
      ) : null}
    </main>
  );
}
