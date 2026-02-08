import { useNavigate } from '@tanstack/react-router';
import ThemedButton from '../components/ThemedButton';

export default function Letter2Page() {
  const navigate = useNavigate();

  return (
    <div className="letter-page">
      <div className="letter-container">
        <div className="letter-content">
          <p className="letter-greeting">Hello again lol,</p>

          <p>
            Just wanted to include that, You're genuinely my favourite footballer. Not just because
            you play well (which definitely do), but because watching you play makes me want to
            believe in effort, and passion a little more, and well who wouldn't want to support a
            person they luv. Every time you tell me you have a match, I do something quietly silly
            but very real—I pray. I pray for my younger brother to play good football, and right
            after that, I pray for you too. That you win, that you play well, that you come off the
            field proud of yourself, cause not a day should you think bad of yourself or think your
            not worth anything( dramatic start naa, guess literature made me like that lol).
          </p>

          <p>
            No matter what, I'll always be there for you and support you—even on days when I don't
            know how to support myself. I'll always cheer for you, even if it's from afar, even if
            you never hear it. And no matter what you do, I'll be there for you—always— even when
            you aren't. I don't expect anything from you. I just want you to know that somewhere out
            there, someone genuinely believes in you and wants the best for you, always( ALWAYSS
            DAA, NOT APA IPA AND ALL). Na onnuku pritvhi allavuku azagha matain analum I care more
            bout u, not really more, just you know that different type of care when someone keeps
            you happy even when they do the smallest things.
          </p>

          <p className="font-semibold">Here are some moments you might wanna know;</p>

          <p>
            <span className="font-semibold">Moment one:-</span> I have already told this,but that
            day before ur fest at school I LITERALLY skipped half PA, because i was to busy watching
            u play football and cheering,but mainly I skipped it cus my friend was negotiating and
            using my help to negotiate the IT sirs to get her laptop back. But still highlight the
            part about YOU
          </p>

          <p>
            <span className="font-semibold">Moment two:-</span> I have also told this but when u
            came back from your field trip I was sooo happy cus I miss my( not my but yuh ) little
            hot crush ( hehe lol, just trying to make u laugh here and there and not TEAR UP and
            think I'm being dramatic and cringe), anyways back to the thing, and as my friends kept
            talking about something I couldn't help but lie my head on top of my hand and just
            admire u unconsciously while again unconsciously smiling(hehe ne patturuka maata).
          </p>

          <p>
            <span className="font-semibold">Moment three:-</span> I'm pretty sure I haven't told
            this, but that day at lunch when u and bhairav were talking then suddenly giggling like
            MANIACS, then u left, I asked that idiotic bhairav what happened and well when he said
            you both were talking and then you pointed at me, just NONCHALANTLY eating my JUICY
            TASTY ORANGEE, since I didn't have my precious banana( the fruit da dw), and then you
            both started laughing at the way I sat and peeled and ate it, which umm very rude, did
            make me blush for some reason, yk? Just knowing you noticed me.
          </p>

          <p>
            you might text me out of pity or sympathy and not to make me sad, but even if you don't
            want to text me and don't like it( even though u say you don't) you don't have to, cause
            no matter what even if it hurts you not replying, I want you to be happy that's all😝😃
          </p>

          <p className="letter-signature">
            (Have a crazy day,which makes you super silly and chalant like meeeeeee you smart ass)
          </p>
        </div>

        <div className="letter-button-container">
          <ThemedButton onClick={() => navigate({ to: '/forever' })}>
            see what forever looks like
          </ThemedButton>
        </div>
      </div>
    </div>
  );
}
