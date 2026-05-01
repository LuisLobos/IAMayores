import { FormEvent, useState } from "react";
import { needOptions, pilotOptions, profileOptions } from "../data/content";

type LeadPayload = {
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  profile: string;
  mainNeed: string;
  pilotInterest: string;
};

type Errors = Partial<Record<keyof LeadPayload, string>>;

const initialValues: LeadPayload = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  profile: "",
  mainNeed: "",
  pilotInterest: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function submitLead(payload: LeadPayload) {
  // Conectar aquí una API real, Google Forms, Airtable, Supabase, Firebase,
  // HubSpot, Mailchimp o una base de datos simple cuando se abra el piloto.
  console.info("Lead simulado CuidaIA:", payload);
  await new Promise((resolve) => window.setTimeout(resolve, 700));
}

export function LeadForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const nextErrors: Errors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Ingresa tu nombre completo.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Ingresa tu correo electrónico.";
    } else if (!isValidEmail(values.email)) {
      nextErrors.email = "Ingresa un correo válido.";
    }

    if (!values.profile) {
      nextErrors.profile = "Selecciona tu perfil.";
    }

    if (!values.mainNeed) {
      nextErrors.mainNeed = "Selecciona la necesidad principal.";
    }

    if (!values.pilotInterest) {
      nextErrors.pilotInterest = "Indica si te interesaría participar.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess("");

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    await submitLead(values);
    setIsSubmitting(false);
    setValues(initialValues);
    setErrors({});
    setSuccess("Gracias por registrarte. Te avisaremos cuando iniciemos la primera fase de validación de CuidaIA.");
  };

  const updateValue = (field: keyof LeadPayload, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  return (
    <form className="rounded-lg border border-slate-200 bg-care-cream p-5 shadow-soft sm:p-7" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5">
        <div>
          <label className="label" htmlFor="fullName">
            Nombre completo
          </label>
          <input
            className="input"
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => updateValue("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName ? <p className="mt-2 text-sm font-bold text-red-700" id="fullName-error">{errors.fullName}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="email">
            Correo electrónico
          </label>
          <input
            className="input"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? <p className="mt-2 text-sm font-bold text-red-700" id="email-error">{errors.email}</p> : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="phone">
              Teléfono opcional
            </label>
            <input
              className="input"
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => updateValue("phone", event.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="location">
              Ciudad / país opcional
            </label>
            <input
              className="input"
              id="location"
              name="location"
              type="text"
              autoComplete="address-level2"
              value={values.location}
              onChange={(event) => updateValue("location", event.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="profile">
            Perfil
          </label>
          <select
            className="input"
            id="profile"
            name="profile"
            value={values.profile}
            onChange={(event) => updateValue("profile", event.target.value)}
            aria-invalid={Boolean(errors.profile)}
            aria-describedby={errors.profile ? "profile-error" : undefined}
          >
            <option value="">Selecciona una opción</option>
            {profileOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.profile ? <p className="mt-2 text-sm font-bold text-red-700" id="profile-error">{errors.profile}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="mainNeed">
            ¿Qué necesidad te interesa más resolver?
          </label>
          <select
            className="input"
            id="mainNeed"
            name="mainNeed"
            value={values.mainNeed}
            onChange={(event) => updateValue("mainNeed", event.target.value)}
            aria-invalid={Boolean(errors.mainNeed)}
            aria-describedby={errors.mainNeed ? "mainNeed-error" : undefined}
          >
            <option value="">Selecciona una opción</option>
            {needOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.mainNeed ? <p className="mt-2 text-sm font-bold text-red-700" id="mainNeed-error">{errors.mainNeed}</p> : null}
        </div>

        <fieldset>
          <legend className="label">¿Te interesaría participar en una entrevista o prueba piloto?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {pilotOptions.map((option) => (
              <label key={option} className="flex min-h-12 items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 text-base font-bold text-care-ink">
                <input
                  className="h-5 w-5 accent-care-teal"
                  type="radio"
                  name="pilotInterest"
                  value={option}
                  checked={values.pilotInterest === option}
                  onChange={(event) => updateValue("pilotInterest", event.target.value)}
                />
                {option}
              </label>
            ))}
          </div>
          {errors.pilotInterest ? <p className="mt-2 text-sm font-bold text-red-700">{errors.pilotInterest}</p> : null}
        </fieldset>

        <button className="btn-primary inline-flex w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registrando interés..." : "Avísenme cuando inicie el piloto"}
        </button>

        {success ? (
          <p className="rounded-lg border border-teal-200 bg-white p-4 text-base font-bold leading-7 text-care-teal" role="status">
            {success}
          </p>
        ) : null}
      </div>
    </form>
  );
}
