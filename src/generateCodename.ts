const firstParts = [
    "Kuun",
    "Tähtien",
    "Yön",
    "Auringon",
    "Revontulten",
    "Kosmoksen",
    "Unien",
    "Mystinen",
    "Salaperäinen",
    "Hopeinen"
];

const secondParts = [
    "vartija",
    "kulkija",
    "näkijä",
    "uneksija",
    "vaeltaja",
    "tulkitsija",
    "etsijä",
    "suojelija",
    "tietäjä",
    "valonkantaja"
];

export function generateCodename(): string {
    const first = firstParts[
        Math.floor(Math.random() * firstParts.length)
    ];

    const second = secondParts[
        Math.floor(Math.random() * secondParts.length)
    ];

    return `${first}${second}`;
}