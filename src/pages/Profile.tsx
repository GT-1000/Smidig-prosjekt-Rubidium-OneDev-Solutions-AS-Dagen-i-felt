import { useState } from "react";
import { UserRound, Save, ShieldCheck, Trash2 } from "lucide-react";
import { loadProfile } from "../utils/profile";
import type { FormEvent } from "react";
import type { ProfileSettings } from "../utils/profile";

interface ProfileProps {
  profile: ProfileSettings;
  onSave: (profile: ProfileSettings) => void;
  onDeleteLocalData: () => void;
}

export default function Profile({
  profile,
  onSave,
  onDeleteLocalData,
}: ProfileProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [showCompletedJobs, setShowCompletedJobs] = useState(
    profile.showCompletedJobs,
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteError, setDeleteError] = useState("");

  function handleDelete() {
    const confirmed = window.confirm(
      "Vil du slette alle lokale arbeidsregistreringer, notater, bilder, oppfølgingsavtaler og profilinnstillinger? Handlingen kan ikke angres.",
    );

    if (!confirmed) return;

    setDeleteMessage("");
    setDeleteError("");
    setMessage("");
    setError("");

    try {
      onDeleteLocalData();
      setDeleteMessage("Lokalt lagrede opplysninger er slettet.");
    } catch {
      setDeleteError("Ikke alle opplysninger kunne slettes. Prøv igjen.");
    } finally {
      const currentProfile = loadProfile();
      setDisplayName(currentProfile.displayName);
      setShowCompletedJobs(currentProfile.showCompletedJobs);
    }
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!displayName.trim()) {
      setError("Skriv inn et visningsnavn.");
      return;
    }

    try {
      onSave({
        displayName: displayName.trim(),
        showCompletedJobs,
      });

      setMessage("Innstillingene er lagret.");
    } catch {
      setError("Innstillingene kunne ikke lagres. Prøv igjen.");
    }
  }

  return (
    <main className="detail-page">
      <header className="detail-header">
        <div className="page-heading-icon">
          <UserRound size={24} aria-hidden="true" />
        </div>

        <p className="page-eyebrow">Min konto</p>
        <h1>Min profil</h1>
        <p>Tilpass OneDevOS til dine behov.</p>
      </header>

      <form className="detail-section profile-form" onSubmit={handleSave}>
        <h2>Profilinnstillinger</h2>

        <div className="form-group">
          <label htmlFor="displayName">Visningsnavn</label>

          <input
            id="displayName"
            type="text"
            value={displayName}
            maxLength={50}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setMessage("");
            }}
          />
        </div>

        <h2>Arbeidsoversikt</h2>

        <label className="profile-option">
          <input
            type="checkbox"
            checked={showCompletedJobs}
            onChange={(event) => {
              setShowCompletedJobs(event.target.checked);
              setMessage("");
            }}
          />
          Vis fullførte oppdrag i arbeidsoversikten
        </label>

        <button className="primary-button" type="submit">
          <Save size={20} aria-hidden="true" />
          Lagre innstillinger
        </button>

        {message && (
          <p className="completed-message" role="status">
            {message}
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
      </form>

      <section className="privacy-notice">
        <h3>
          <ShieldCheck size={18} aria-hidden="true" />
          Personvern
        </h3>

        <p>
          Profilinnstillinger, arbeidsregistreringer, bilder og
          oppfølgingsavtaler lagres lokalt i nettleseren på denne enheten.
        </p>

        <p>
          Andre med tilgang til samme nettleserprofil kan få tilgang til
          informasjonen. Prototypen har ingen brukerkonto eller ekstern
          database.
        </p>

        <p>
          Prototypen har ingen automatisk slettefrist. Du kan slette
          opplysningene nedenfor. Bruk kun fiktive opplysninger.
        </p>
      </section>
      <section className="detail-section local-data-section">
        <h2>Lokalt lagrede opplysninger</h2>

        <p>
          Du kan slette arbeidsregistreringer, notater, bilder,
          oppfølgingsavtaler og profilinnstillinger på denne enheten.
          Opprinnelige testoppdrag beholdes.
        </p>

        <button
          type="button"
          className="delete-data-button"
          onClick={handleDelete}
        >
          <Trash2 size={20} aria-hidden="true" />
          Slett lokalt lagrede opplysninger
        </button>

        <p className="photo-helper">Handlingen kan ikke angres.</p>

        {deleteMessage && (
          <p className="completed-message" role="status">
            {deleteMessage}
          </p>
        )}

        {deleteError && (
          <p className="error-message" role="alert">
            {deleteError}
          </p>
        )}
      </section>
    </main>
  );
}
