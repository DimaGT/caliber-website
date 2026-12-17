"use client";

import { type FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import TextScramble from "@/components/animations/TextScramble";

type FormStatus = "idle" | "sending" | "success" | "error";

type ArticleContactFormProps = {
  title?: string;
  note?: string;
};

export default function ArticleContactForm({
  title,
  note,
}: ArticleContactFormProps) {
  const t = useTranslations("blog.article.respond");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const heading = title ?? t("title");
  const body = note ?? t("note");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !contact || !message) {
      setStatus("error");
      setFeedback(t("errorGeneric"));
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          message,
          source: "insights",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFeedback(t("successMessage"));
        form.reset();
        return;
      }

      setStatus("error");
      setFeedback(t("errorGeneric"));
    } catch {
      setStatus("error");
      setFeedback(t("errorNetwork"));
    }
  }

  return (
    <div className="mxd-article-comments">
      <div className="mxd-article-comments__respond">
        <h3>{heading}</h3>
        <p className="mxd-article__normal">{body}</p>
        {status === "success" ? (
          <p className="reply__text" role="status">
            {feedback}
          </p>
        ) : (
          <div className="comments-respond__form">
            <form className="form" onSubmit={onSubmit}>
              <div className="container-fluid p-0">
                <div className="row gx-5 comments-respond__row">
                  <div className="col-12 col-md-6 mxd-grid-item no-margin">
                    <input
                      type="text"
                      name="name"
                      placeholder={t("form.name")}
                      required
                      maxLength={120}
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="col-12 col-md-6 mxd-grid-item no-margin">
                    <input
                      type="text"
                      name="contact"
                      placeholder={t("form.contact")}
                      required
                      maxLength={200}
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="col-12 mxd-grid-item">
                    <textarea
                      name="message"
                      placeholder={t("form.message")}
                      required
                      maxLength={2000}
                      disabled={status === "sending"}
                      defaultValue=""
                    />
                  </div>
                  <div className="col-12 mxd-grid-item">
                    <button
                      className="btn btn-default-icon btn-default-accent slide-right"
                      type="submit"
                      disabled={status === "sending"}
                    >
                      <TextScramble className="btn-caption mxd-scramble">
                        {status === "sending" ? t("form.sending") : t("form.submit")}
                      </TextScramble>
                      <i className="btn-icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          version="1.1"
                          viewBox="0 0 18 18"
                        >
                          <path d="M10.8,0v3.6h-3.6V0h3.6ZM14.4,10.8h3.6v-3.6h-3.6v-3.6h-3.6v3.6H0v3.6h10.8v3.6h3.6v-3.6ZM10.8,14.4h-3.6v3.6h3.6v-3.6Z" />
                        </svg>
                      </i>
                    </button>
                  </div>
                </div>
              </div>
            </form>
            {status === "error" && feedback ? (
              <p className="reply__text" role="alert">
                {feedback}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
