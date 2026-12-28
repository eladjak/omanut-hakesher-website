# Omanut HaKesher Website: working instructions

Before starting each request, record the intended outcome, the evidence that will prove it, and who will check it. Follow the existing session and task workflow in [CLAUDE.md](CLAUDE.md); retain any stronger applicable instructions.

For every change, require green applicable checks and one independent review. Follow the [README local quality gates](README.md#local-quality-gates), including `npm run check:commerce:offline`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`; run the commerce check after the build to scan generated book artifacts. Before release, prepare a rollback plan; after release, check the live result on phone and desktop and record the evidence. A local build alone does not prove a deployment or production readiness.

Ordinary code changes still require these checks and review. Content and commerce have additional, fail-closed publication gates: testimonials, protected book content, checkout, and provider-dependent flows must remain unavailable until their applicable entitlement, payment, proof, or provider requirements are implemented and approved. Provider, payment, DNS, email, authentication, and production-data checks require isolated staging or sandbox credentials as described in the README. Do not treat passing offline checks as approval to open these gates.
