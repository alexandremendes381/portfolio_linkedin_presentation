import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { GithubLogo, InstagramLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";
import { profile } from "./data";

const schema = z.object({
  name: z.string().min(3, "Informe seu nome"),
  email: z.string().email("Digite um e-mail válido"),
  message: z.string().min(5, "Escreva sua mensagem"),
});

export default function Contact() {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setStatus(null);
    try {
      await emailjs.send(
        "service_u9t21jm",
        "template_8hbjqhk",
        { from_name: data.name, message: data.message, reply_to: data.email },
        "FpsMSmz0lsukTNBXo"
      );
      setStatus({ ok: true, text: "Mensagem enviada. Obrigado pelo contato!" });
      reset();
    } catch (error) {
      setStatus({ ok: false, text: `Não foi possível enviar agora${error?.text ? `: ${error.text}` : ""}. Tente pelo LinkedIn.` });
    }
  };

  return (
    <section id="contato" className="section wrap">
      <div className="card contact">
        <div className="contact__intro">
          <span className="eyebrow">Contato</span>
          <h2>Vamos conversar sobre a sua vaga ou projeto</h2>
          <p>
            Aberto a oportunidades Full Stack, Backend (Python) e Frontend (React). {profile.availability}.
          </p>
          <p className="contact__loc">
            <MapPin size={16} weight="fill" /> {profile.location}
          </p>
          <div className="actions">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn--primary">
              <LinkedinLogo size={18} weight="fill" /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <GithubLogo size={18} weight="fill" /> GitHub
            </a>
            <a href={profile.links.instagram} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <InstagramLogo size={18} weight="fill" /> Instagram
            </a>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label>
            <span>Nome</span>
            <input type="text" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />
            {errors.name && <small>{errors.name.message}</small>}
          </label>
          <label>
            <span>E-mail</span>
            <input type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
            {errors.email && <small>{errors.email.message}</small>}
          </label>
          <label>
            <span>Mensagem</span>
            <textarea rows={5} {...register("message")} aria-invalid={!!errors.message} />
            {errors.message && <small>{errors.message.message}</small>}
          </label>
          <div className="form__footer">
            <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </button>
            {status && (
              <p className={`form__status${status.ok ? " is-ok" : " is-error"}`} role="status">
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
