import { useInView } from "react-intersection-observer";

export function useSectionInView() {
  return useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
}
