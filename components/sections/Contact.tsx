"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import { fadeUp, staggerContainer, drawLine, EASE_OUT_EXPO } from "@/lib/animations";

const NEEDS = [
  "Bureau privatif",
  "Coworking",
  "Salle de réunion",
  "Domiciliation",
  "Autre demande",
];

const CONTACT_ROWS = [
  { k: "Adresse", v: "9 avenue d'Italie\n68110 Illzach" },
  { k: "Téléphone", v: "03 89 52 52 00", href: "tel:+33389525200" },
  { k: "Accueil", v: "Lun — Ven · 8 h 30 — 18 h" },
  { k: "Résidents", v: "Accès badgé 24 h / 24" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative bg-cream-light">
      <div className="section-shell py-24 md:py-32">
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-12% 0px" }}
        >
          <motion.div
            variants={drawLine}
            className="h-px w-full origin-left bg-ink/20"
          />
          <motion.div
            variants={fadeUp}
            className="mt-4 flex items-baseline justify-between gap-6"
          >
            <span className="data-label">Prendre contact — 04 / 04</span>
            <span className="data-label">Réponse sous 24 h ouvrées</span>
          </motion.div>
        </motion.div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
          {/* ——— Colonne gauche : le lieu ——— */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-[clamp(2.5rem,7vw,5rem)] uppercase leading-[0.86] tracking-tightest">
              Venez
            </h2>
            <p className="font-serif text-[clamp(2rem,5.5vw,4rem)] italic leading-[0.9] text-ink/80">
              voir sur place.
            </p>

            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
              La visite dure vingt minutes. On vous montre les lots libres, on
              répond au budget, et vous repartez avec une proposition écrite.
            </p>

            <dl className="mt-10 border-t border-ink/15">
              {CONTACT_ROWS.map((row) => (
                <div
                  key={row.k}
                  className="flex items-start justify-between gap-6 border-b border-ink/15 py-4"
                >
                  <dt className="data-label pt-0.5">{row.k}</dt>
                  <dd className="text-right text-sm leading-relaxed">
                    {row.href ? (
                      <a href={row.href} className="link-hover font-medium">
                        {row.v}
                      </a>
                    ) : (
                      row.v.split("\n").map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Vignette du bâtiment */}
            <a
              href="https://maps.google.com/?q=9+avenue+d'Italie+68110+Illzach"
              target="_blank"
              rel="noreferrer"
              className="group relative mt-10 block aspect-[16/9] overflow-hidden border border-ink"
              onMouseEnter={() => setCursor("text", "Itinéraire")}
              onMouseLeave={resetCursor}
            >
              <Image
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85"
                alt="Le bâtiment du Centre d'Affaires Ulysse, avenue d'Italie à Illzach"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-[1.3s] ease-expo group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-ink/25 transition-colors duration-700 group-hover:bg-ink/10" />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-light">
                Ouvrir l&apos;itinéraire
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </a>
          </div>

          {/* ——— Colonne droite : le formulaire ——— */}
          <div className="relative">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="flex min-h-[420px] flex-col justify-center border border-ink bg-cream p-10 md:p-14"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
                  <Check className="h-5 w-5 text-white" strokeWidth={2} />
                </span>
                <h3 className="mt-8 font-display text-3xl uppercase leading-tight tracking-tightest">
                  Demande reçue
                </h3>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                  Un membre de l&apos;équipe vous rappelle sous 24 heures
                  ouvrées pour caler la visite. Pour une urgence, le 03 89 52 52
                  00 répond directement.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="link-hover mt-8 self-start font-mono text-[11px] uppercase tracking-[0.18em]"
                >
                  Envoyer une autre demande
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                variants={staggerContainer(0.06, 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10% 0px" }}
                className="border border-ink bg-cream p-7 md:p-10 lg:p-12"
              >
                <motion.p variants={fadeUp} className="data-label mb-8">
                  Formulaire de visite
                </motion.p>

                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <motion.div variants={fadeUp}>
                    <Field label="Prénom" name="firstName" required />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field label="Nom" name="lastName" required />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field
                      label="Email professionnel"
                      name="email"
                      type="email"
                      placeholder="prenom@entreprise.fr"
                      required
                    />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field
                      label="Téléphone"
                      name="phone"
                      type="tel"
                      placeholder="06 00 00 00 00"
                      required
                    />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field label="Entreprise" name="company" required />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <SelectField label="Ce que vous cherchez" name="need" options={NEEDS} />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field
                      label="Nombre de postes"
                      name="seats"
                      type="number"
                      placeholder="4"
                      required
                    />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Field
                      label="Emménagement souhaité"
                      name="movein"
                      type="month"
                    />
                  </motion.div>
                  <motion.div variants={fadeUp} className="sm:col-span-2">
                    <TextAreaField
                      label="Précisions"
                      name="message"
                      placeholder="Contraintes, budget, questions…"
                    />
                  </motion.div>
                </div>

                <motion.div
                  variants={fadeUp}
                  className="mt-10 flex flex-wrap items-center justify-between gap-5"
                >
                  <p className="max-w-[16rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    Vos données servent uniquement à traiter cette demande.
                  </p>
                  <button
                    type="submit"
                    className="btn-solid px-8 py-4"
                    onMouseEnter={() => setCursor("hover")}
                    onMouseLeave={resetCursor}
                  >
                    Demander une visite
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </motion.div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——————————————————————— Champs ——————————————————————— */

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="field-box">
      <label htmlFor={name}>
        {label}
        {required && <span className="text-ink/40"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div className="field-box">
      <label htmlFor={name}>
        {label}
        <span className="text-ink/40"> *</span>
      </label>
      <div className="relative">
        <select id={name} name={name} required className="appearance-none pr-8">
          <option value="">Sélectionner</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}

function TextAreaField({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <div className="field-box">
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        rows={3}
        placeholder={placeholder}
        className="resize-none"
      />
    </div>
  );
}
