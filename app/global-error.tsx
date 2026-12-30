"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "sans-serif", padding: 40 }}>
        <h1>Quelque chose s’est mal passé</h1>
        <p>Une erreur critique a empêché l’application de démarrer.</p>
        <button type="button" onClick={reset}>
          Réessayer
        </button>
      </body>
    </html>
  );
}
