// Animações da FehCapas (GSAP + ScrollTrigger + SplitText)
(() => {
  // Se o CDN falhar, a página continua normal e visível.
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Só anima para quem não pediu menos movimento no sistema.
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", (ctx) => {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => gsap.utils.toArray(s);
    const split = (el) =>
      SplitText.create(el, { type: "words", mask: "words", wordsClass: "split-word" });
    // Desliga a transição do CSS durante a animação para as duas não brigarem.
    const limpo = { transition: "none", clearProps: "all" };

    /* 1. Entrada do topo */
    const hero = [".hero .div-esquerda", ".hero .div-direita"];
    gsap.set(hero, { autoAlpha: 0 });
    const fontes = Promise.race([
      document.fonts.ready,
      new Promise((ok) => setTimeout(ok, 1200)),
    ]);

    fontes.then(() => ctx.add(() => {
      const titulo = split(".hero h2");
      gsap.set(hero, { autoAlpha: 1 });
      gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .from("header > *", { y: -20, autoAlpha: 0, stagger: 0.08, duration: 0.6, ...limpo })
        .from(".caixa-laranja", { clipPath: "inset(0 100% 0 0)", duration: 0.7 }, 0.2)
        .from(titulo.words, { yPercent: 110, stagger: 0.07, ease: "power4.out", duration: 1 }, 0.35)
        .from(".hero .div-esquerda > p:not(.diferenciais)", { y: 24, autoAlpha: 0 }, "-=0.6")
        .from(".hero-cta", { y: 18, autoAlpha: 0, ...limpo }, "-=0.55")
        .from(".diferenciais", { autoAlpha: 0 }, "-=0.45")
        .from(".hero .div-direita", { x: 60, autoAlpha: 0, duration: 1.1 }, 0.45)
        .from(".div-direita img", { scale: 0.88, rotation: -4, duration: 1.2 }, "<0.15")
        .from(".div-direita button", { scale: 0.6, autoAlpha: 0, ease: "back.out(2)" }, "-=0.5");

      /* 2. Títulos das seções, palavra por palavra */
      $$(".about-left h2, .montar-left h2, .titulo-colecao h2").forEach((el) => {
        gsap.from(split(el).words, {
          yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      ScrollTrigger.refresh();
    }));

    // Flutuação suave da capa, pausada quando sai da tela
    gsap.to(".div-direita img", {
      y: -12, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true,
      scrollTrigger: { trigger: ".hero", toggleActions: "play pause resume pause" },
    });

    /* 3. Blocos que entram com o scroll */
    const revelar = (alvos, trigger, extra = {}) =>
      gsap.from(alvos, {
        y: 36, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, ...extra,
        scrollTrigger: { trigger, start: "top 82%", once: true },
      });

    revelar(".quality p", ".quality");
    revelar(".about-left h3, .about-left p", ".about-left");
    revelar(".about-right .card", ".about-right");
    revelar(".montar-left h3, .montar-left p", ".montar-left");
    revelar(".montar-cta", ".montar-left", { ...limpo, delay: 0.35 });
    revelar(".montar-right", ".montar-right", { y: 60 });
    revelar(".montar-right > img", ".montar-right", { y: 0, scale: 0.85, delay: 0.25 });
    revelar(".titulo-colecao h3", ".titulo-colecao");
    revelar(".card-colecao", ".container-colecao");
    revelar(".logo-footer p", "footer", { y: 12, scrollTrigger: { trigger: "footer", start: "top bottom", once: true } });

    /* 4. Contador de clientes */
    const clientes = $(".quality p");
    const original = clientes.textContent;
    const n = { valor: 0 };
    const escrever = () =>
      (clientes.textContent = `+${Math.round(n.valor).toLocaleString("pt-BR")} clientes`);
    escrever();
    gsap.to(n, {
      valor: 2000, duration: 1.8, ease: "power2.out", onUpdate: escrever,
      scrollTrigger: { trigger: ".quality", start: "top 90%", once: true },
    });

    /* 5. Interações */
    const limpar = [];
    const ouvir = (el, evento, fn) => {
      el.addEventListener(evento, fn);
      limpar.push(() => el.removeEventListener(evento, fn));
    };

    if (matchMedia("(hover: hover)").matches) {
      $$(".card-colecao").forEach((card) => {
        const img = card.querySelector("img");
        const mover = (y, scale, rotation) =>
          gsap.to(img, { y, scale, rotation, duration: 0.45, ease: "power3.out", overwrite: "auto" });
        ouvir(card, "mouseenter", () => mover(-10, 1.05, -3));
        ouvir(card, "mouseleave", () => mover(0, 1, 0));
      });
    }

    // Links do menu mobile entram em sequência
    ouvir($(".menu-toggle"), "click", () => {
      if (!$("header").classList.contains("menu-open")) return;
      gsap.fromTo(".navbar a",
        { x: -20, autoAlpha: 0, transition: "none" },
        { x: 0, autoAlpha: 1, duration: 0.35, stagger: 0.06, overwrite: true, clearProps: "all" });
    });

    return () => {
      limpar.forEach((fn) => fn());
      clientes.textContent = original;
    };
  });
})();
