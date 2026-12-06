import { useState } from 'react';
import { addAdvice } from '../api.js';

// Inline feedback composer that expands inside an idea card.
export default function IdeaCommentBox({ ideaId, onAdded, onClose }) {
  const [body, setBody] = useState('');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!body.trim()) {
      setError('Write a line or two of feedback.');
      return;
    }
    try {
      setState('saving');
      setError('');
      const advice = await addAdvice(ideaId, { body });
      setBody('');
      setDone(true);
      onAdded(advice);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setState('idle');
    }
  }

  return (
    <form className="card-comment" onSubmit={handleSubmit}>
      <textarea
        rows={2}
        maxLength={2000}
        aria-label="Your feedback on this idea"
        placeholder="What would you tell this founder?"
        value={body}
        onChange={(event) => {
          setBody(event.target.value);
          setDone(false);
        }}
      />

      <div className="card-comment__foot">
        {error ? (
          <p className="form-error">{error}</p>
        ) : done ? (
          <p className="form-ok">Thanks — your feedback is in.</p>
        ) : (
          <span className="card-comment__hint">Feedback is public.</span>
        )}

        <div className="card-comment__buttons">
          <button type="button" className="card-action" onClick={onClose}>
            Cancel
          </button>
          <button className="button" type="submit" disabled={state === 'saving'}>
            {state === 'saving' ? 'Posting…' : 'Post'}
          </button>
        </div>
      </div>
    </form>
  );
}
