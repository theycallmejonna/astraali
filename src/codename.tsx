
import { useState } from 'react';
import { generateCodename } from './generateCodename';

type CodenameProps = {
    userId: string | null;
};

function Codename({ userId }: CodenameProps) {
    const [codename, setCodename] = useState<string | null>(() => {
        if (userId) {
            return (
                localStorage.getItem(`astraaliCodename_${userId}`) ||
                localStorage.getItem('astraaliCodename')
            );
        }

        return localStorage.getItem('astraaliCodename');
    });

    function handleGenerate() {
        const newName = generateCodename();

        localStorage.setItem('astraaliCodename', newName);

        if (userId) {
            localStorage.setItem(`astraaliCodename_${userId}`, newName);
        }

        setCodename(newName);
    }

    return (
        <main className="horoscope-page">
            <section className="horoscope-intro">
                <p className="eyebrow">ASTRAALIN MYSTINEN MAAILMA</p>
                <h1>Tähtinimesi</h1>
                <p>Selvitä oma astrologinen tähtinimesi.</p>
            </section>

            <section className="horoscope-generator">
                <h2>Millainen on tähtinimesi?</h2>

                {codename && (
                    <div className="horoscope-result">
                        <div className="zodiac-symbol">✦</div>
                        <h2>{codename}</h2>
                        <p>Tämä on sinun tähtinimesi!</p>
                    </div>
                )}

                <button
                    type="button"
                    className="button button-primary"
                    onClick={handleGenerate}
                >
                    {codename
                        ? 'Luo minulle uusi tähtinimi'
                        : 'Luo tähtinimeni'}
                </button>
            </section>
        </main>
    );
}

export default Codename;
