import { FaShieldHalved, FaLock, FaEnvelope } from "react-icons/fa6";
function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 pb-16 sm:px-6 sm:py-10">
      <main>
        <div className="mb-8 rounded-3xl bg-[var(--restaurant-footer)] px-6 py-7 text-center text-[var(--restaurant-footer-text)] shadow-sm sm:px-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--restaurant-accent)] text-2xl text-[var(--restaurant-accent-contrast)]">
            <FaShieldHalved />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Politika Privatnosti
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[var(--restaurant-footer-text)]/75">
            Vaša privatnost je prioritet
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3 text-[var(--restaurant-accent)]">
              <FaLock size={18} />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                1. Prikupljanje podataka
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--restaurant-text-muted)]">
              Prikupljamo vaše ime, prezime, email adresu isključivo u svrhu
              poboljšanja vašeg iskustva
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3 text-[var(--restaurant-accent)]">
              <FaShieldHalved size={18} />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                2. Upotreba podataka
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--restaurant-text-muted)]">
              Vaši podaci se koriste isključivo unutar našeg sistema. Nikada ih
              ne dijelimo sa trećim stranama niti ih koristimo za neželjeni
              marketing (SPAM).
            </p>
          </section>
          <section className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-bg-muted)] p-5 sm:col-span-2 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 text-[var(--restaurant-accent)]">
                <FaEnvelope size={20} />
              </div>
              <div>
                <p className="text-sm leading-relaxed text-[var(--restaurant-text-muted)]">
                  Zadnja izmjena: 17.12.2025. <br />
                  Ukoliko imate pitanja, kontaktirajte nas na: <br />
                  <span className="font-semibold text-[var(--restaurant-text)]">
                    support@restorancms.ba
                  </span>
                </p>
              </div>
            </div>
          </section>
        </div>

        <p className="pt-8 text-center text-xs text-[var(--restaurant-text-muted)]">
          Korištenjem aplikacije pristajete na gore navedene uslove.
        </p>
      </main>
    </div>
  );
}

export default Page;
