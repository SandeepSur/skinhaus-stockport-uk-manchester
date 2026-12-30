import { BrandLogo } from "@/components/BrandLogo";
import { HeaderClient } from "@/components/HeaderClient";

export function Header({ activePath = "/" }: { activePath?: string }) {
  return (
    <HeaderClient
      activePath={activePath}
      logo={<BrandLogo variant="light" />}
    />
  );
}
