import gsap from 'gsap'
import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useReveal(root: Ref<HTMLElement | null>) {
  let context: gsap.Context | undefined

  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: undefined,
        })
      })
    }, root.value)
  })

  onBeforeUnmount(() => context?.revert())
}
