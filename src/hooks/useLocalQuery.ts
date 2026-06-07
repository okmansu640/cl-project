/**
 * useLocalQuery
 * Anima SDK의 useQuery를 감싸는 래퍼 훅.
 * - SDK가 데이터를 반환하면 (isPending=false, data.length > 0) → DB 데이터 사용
 * - SDK가 비어있거나 로딩 중이면 → 로컬 JSON fallback 즉시 반환
 * 로컬(npm run dev) 환경에서도 항상 데이터가 표시됩니다.
 */
import { useQuery } from "@animaapp/playground-react-sdk";
import localHeroSlides from "@/data/heroSlides.json";
import localProducts from "@/data/products.json";
import localProductReviews from "@/data/productReviews.json";
import localEvents from "@/data/events.json";
import localPromoPopups from "@/data/promoPopups.json";

type EntityName =
  | "HeroSlide"
  | "Product"
  | "ProductReview"
  | "Event"
  | "PromoPopup";

const LOCAL_DATA: Record<EntityName, unknown[]> = {
  HeroSlide: localHeroSlides,
  Product: localProducts,
  ProductReview: localProductReviews,
  Event: localEvents,
  PromoPopup: localPromoPopups,
};

export function useLocalQuery<T = unknown>(
  entity: EntityName,
  params?: Parameters<typeof useQuery>[1],
): { data: T[]; isPending: false } {
  // Always call useQuery unconditionally (Rules of Hooks)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = useQuery(entity as any, params as any);
  const dbData = result.data as T[] | undefined;
  const isPending = result.isPending as boolean;

  // If SDK returned real data, use it; otherwise fall back to local JSON
  if (!isPending && Array.isArray(dbData) && dbData.length > 0) {
    return { data: dbData, isPending: false };
  }

  return { data: LOCAL_DATA[entity] as T[], isPending: false };
}

export function useLocalQueryById<T = unknown>(
  entity: EntityName,
  id: string,
): { data: T | undefined; isPending: boolean } {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = useQuery(entity as any, id);
  const dbData = result.data as T | undefined;
  const isPending = result.isPending as boolean;

  if (!isPending && dbData) {
    return { data: dbData, isPending: false };
  }

  if (isPending) {
    // Give SDK a brief moment; meanwhile check local JSON
    const localItem = (LOCAL_DATA[entity] as Array<{ id: string }>).find(
      (item) => item.id === id,
    ) as T | undefined;
    // Return local data immediately even while SDK is loading
    return { data: localItem, isPending: false };
  }

  // SDK returned nothing — use local JSON
  const localItem = (LOCAL_DATA[entity] as Array<{ id: string }>).find(
    (item) => item.id === id,
  ) as T | undefined;
  return { data: localItem, isPending: false };
}
