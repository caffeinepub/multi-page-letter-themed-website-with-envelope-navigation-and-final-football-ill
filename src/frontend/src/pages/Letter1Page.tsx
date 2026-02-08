import { useNavigate } from '@tanstack/react-router';
import ThemedButton from '../components/ThemedButton';

export default function Letter1Page() {
  const navigate = useNavigate();

  return (
    <div className="letter-page">
      <div className="letter-container">
        <div className="letter-content">
          <p className="letter-greeting">Dear sidharth(hehe hello),</p>

          <p>Letters are my love language so yuh,</p>

          <p>
            You see I truly care about you — not in that loud way, where I call u my life partner or
            oxygen cylinder 🤭, but in a steady, constant one. Andha kutty moments'la, I catch
            myself wondering if you're okay, if you're well, if you're happy. It comes naturally,
            without trying.
          </p>

          <p>
            Whenever you're unwell, even slightly, I worry and pray that you feel better soon. And
            when you have the smallest ache or injury, my first thought is wishing I could take it
            away for you — or at least make it lighter, maybe even give the pain to myself hehe, na
            enna irundhalum adipatu Iruka than poran so yuhh, it's just that your well-being
            genuinely matters to me.
          </p>

          <p>
            I really only wish and dream to not only date you, but genuinely get to know YOU and be
            closer with you — even if that closeness is just friendship. I'd be happy with that, in
            this universe and any other where things align. Having you in my life, in any form,
            would mean a lot to me( kinda cringe na hehe,just feelings anna dw).
          </p>

          <p>
            I didn't write this to pressure or expect anything — just to be honest, and kind, and
            real.
          </p>

          <p className="letter-signature">
            Sincerely,
            <br />
            SHARAAAAAAAA(akshara dumbie, remember shara is my nickname)
          </p>
        </div>

        <div className="letter-button-container">
          <ThemedButton onClick={() => navigate({ to: '/' })}>
            go back for second letter
          </ThemedButton>
        </div>
      </div>
    </div>
  );
}
