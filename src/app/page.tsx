import Link from "next/link";
import { Button } from "~/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-grow items-center justify-center">
      <div className="flex gap-8">
        <Link href="/cosmo">
          <Button size="lg" className="min-w-[200px] text-lg">
            Go to Cosmo
          </Button>
        </Link>
        <Link href="/transfer">
          <Button size="lg" className="min-w-[200px] text-lg">
            Go to Transfer
          </Button>
        </Link>
      </div>
    </div>
  );
}
