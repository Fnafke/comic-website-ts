import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// Seed data. Add new chapters here: the seed is idempotent, so running it on
// every deploy only inserts what's missing and never creates duplicates.
// A chapter is identified by (chapterType, chapterNumber).
const chapters = [
    {
        chapterNumber: 1,
        chapterCoverHash: 'liWKLsE',
        chapterTitle: 'Part 1: The World vs. Made In Heaven',
        chapterDescription: "The fierce battle between them begins and... concludes? What is there more we don't know of?",
        chapterImagesHash: '88RpG1b',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 2,
        chapterCoverHash: 'b5i5lOd',
        chapterTitle: 'Part 2: The World vs. Killer Queen',
        chapterDescription: "2 years have passed since a person with powers attacked our main protagonist? Who is he and who is he working with? What do they want?",
        chapterImagesHash: '9qeLKCL',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 3,
        chapterCoverHash: 'DKbvzHA',
        chapterTitle: 'The Intruder',
        chapterDescription: "Jotaro gets ambushed by another person of Dio's organisation, but he escapes and has acquired the coordinates to a hidden pyramid. On his way he gets ambushed again. What's next for him?",
        chapterImagesHash: 'hHjXfWs',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 4,
        chapterCoverHash: 'BLUZ4Se',
        chapterTitle: 'Zaraki Kenpachi',
        chapterDescription: "Jotaro and Shinji are on their way to retrieve the Reqiuem Arrow, but, they realise that they're not alone.",
        chapterImagesHash: 'lZlvQNO',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 5,
        chapterCoverHash: 'jbzbWqt',
        chapterTitle: 'Bankai',
        chapterDescription: "In the middle of grief, Shinji Hirako continues his battle with Zaraki Kenpachi and seems to have finally gotten the advantage on Zaraki. But is Shinji's power enough to stop that monster?",
        chapterImagesHash: 'nUxQYR4',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 6,
        chapterCoverHash: 'R5mLfrC',
        chapterTitle: 'Gojo Satoru',
        chapterDescription: "After a hard fought battle, Gojo Satoru mixed his red and blue abilities to form his maximum ability called 'Purple'. Is this the end for Shinji Hirako?",
        chapterImagesHash: 'qwpda49',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 7,
        chapterCoverHash: 'FRFH2jH',
        chapterTitle: 'The Resurrection',
        chapterDescription: "After defeating Gojo Satoru, Jotaro Kujo and Shinji Hirako made their way to the hidden garden on the other side of the pyramid, where they are confronted by Diavolo holding the Reqiuem Arrow. What is his goal?",
        chapterImagesHash: 'SMoG2ek',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 8,
        chapterCoverHash: 'JpH3hGv',
        chapterTitle: 'Made In Heaven',
        chapterDescription: "As planned by Dio Brando himself, his resurrection has been realised. With the Reqiuem Arrow in his grasp, he's sure to become unstoppable.",
        chapterImagesHash: 'DqSGQhl',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 9,
        chapterCoverHash: 'gl7hL3r',
        chapterTitle: 'The World of Stopped Time',
        chapterDescription: "Unbound by the seals on his body, Dio Brando is now able to freely use all his power and the 3 of them seem to be no match for him. How are they going to stop him?",
        chapterImagesHash: 'smlayNs',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 10,
        chapterCoverHash: 'kQAN32O',
        chapterTitle: 'Shinji Hirako',
        chapterDescription: "Dio obtained the power to put time to a halt and he wants to make sure no one makes it past the end.",
        chapterImagesHash: 'zLy1ClX',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 11,
        chapterCoverHash: 'mp5ULy8',
        chapterTitle: 'Two centimeters',
        chapterDescription: "Shinji remembers what happened to him and his friends and has entered his True Bankai form. Unable to control it, he jumps at Dio. Is he finally going to defeat him?",
        chapterImagesHash: '0EIGpzy',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 12,
        chapterCoverHash: 'iVxyl9f',
        chapterTitle: 'The sole survivor',
        chapterDescription: "Dio defeated everyone... or did he? There is one person standing, one desperate attempt left to defeat this god like being.",
        chapterImagesHash: 'lNDdQfp',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 13,
        chapterCoverHash: '88UDZIf',
        chapterTitle: 'Hell',
        chapterDescription: "Dio's stand Made In Heaven has evolved and is able to transport all of humanity to another universe, but before doing that, he wants to get rid of Jotaro.",
        chapterImagesHash: 'tahIXvo',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-02-24',
    },
    {
        chapterNumber: 14,
        chapterCoverHash: 'RG6W2bq',
        chapterTitle: 'Minor Inconvenience',
        chapterDescription: "Dio welcomes Jotaro to his Hell. The heat is unbearable but Jotaro seems to bare it. The cards are in Jotaro's favour... is this their final clash?",
        chapterImagesHash: 'gtfGKxR',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-03-03',
    },
    {
        chapterNumber: 15,
        chapterCoverHash: 'mm5RMjV',
        chapterTitle: 'The Awakening',
        chapterDescription: "Dio Brando is 20 years old and still has not awakened his powers yet. Genryusai Yamamoto, Dio's best friend, reassures him that he's better off not awakening his powers but Dio is envious of him.",
        chapterImagesHash: 'DfKkKFo',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-03-10',
    },
    {
        chapterNumber: 16,
        chapterCoverHash: 'EIeL2NH',
        chapterTitle: 'The Beginning of the End',
        chapterDescription: "Dio shares with Yamamoto that he finally awakened his powers and that they can finally save their kind from discrimination. Yamamoto isn't too fond of Dio's vision on 'saving the world', it doesn't align with his. What does this mean for Dio now...?",
        chapterImagesHash: 'FXGO5zV',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-03-17',
    },
    {
        chapterNumber: 17,
        chapterCoverHash: 'REnQp2u',
        chapterTitle: 'The Sealing',
        chapterDescription: "After his massive show in the courtroom, Dio got sent to the underground prison, there he got a visit from the person whom he'll loathe forever.",
        chapterImagesHash: 'EMrajsK',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-03-23',
    },
    {
        chapterNumber: 18,
        chapterCoverHash: '1lwhXpj',
        chapterTitle: 'High-Rise Invasion',
        chapterDescription: "100 years have passed since the sealing of Dio Brando and an army emerges at the edges of the British lands. An unexpected invasion begins!",
        chapterImagesHash: 'x5X1Wra',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-03-30',
    },
    {
        chapterNumber: 19,
        chapterCoverHash: 'VtZ7cfU',
        chapterTitle: 'You sure can put up a fight!',
        chapterDescription: "The clash between the German Captain and Yulker Musalim begins! Will Yulker succeed in protecting everyone?",
        chapterImagesHash: 'M4wwaNQ',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-04-07',
    },
    {
        chapterNumber: 20,
        chapterCoverHash: 'gjFgCt6',
        chapterTitle: "War's Potential",
        chapterDescription: "Yulker unleashes his Domain Expansion on the German Captain. Their clash continues!",
        chapterImagesHash: '8942TQj',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-04-13',
    },
    {
        chapterNumber: 21,
        chapterCoverHash: 'IxDr7xh',
        chapterTitle: 'What was that feeling?',
        chapterDescription: "The invasion can't be halted even though the German Captain has been defeated!",
        chapterImagesHash: '7oG5KiW',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-04-20',
    },
    {
        chapterNumber: 22,
        chapterCoverHash: 'scaxCjV',
        chapterTitle: 'The Almighty',
        chapterDescription: "What's the cause of that weird feeling?",
        chapterImagesHash: 'BPgXm17',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-04-27',
    },
    {
        chapterNumber: 23,
        chapterCoverHash: 'FewEolp',
        chapterTitle: 'Yhwach',
        chapterDescription: "The Captain of the German Empire, The final successor of the German Throne... Yhwach.",
        chapterImagesHash: 'UW3Hucu',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-05-05',
    },
    {
        chapterNumber: 24,
        chapterCoverHash: 'CGhJ1oa',
        chapterTitle: 'The Balance of Love',
        chapterDescription: "Bambietta Basterbine begins her task of healing the injured Captain Yhwach and Dio Brando... but realises that something is very wrong and that she's not alone.",
        chapterImagesHash: 'Bzoi1MJ',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-05-12',
    },
    {
        chapterNumber: 25,
        chapterCoverHash: 'Cx8WKbT',
        chapterTitle: 'The Balance of Love 2',
        chapterDescription: "Bambietta vs. Haschwalt continues! Bambietta has finally found a worthy opponent in this war!",
        chapterImagesHash: 'DL1ixid',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-05-19',
    },
    {
        chapterNumber: 26,
        chapterCoverHash: 'f4Ecq55',
        chapterTitle: 'The Balance of Love 3',
        chapterDescription: "The fight rages on! Bambietta seems to be in her zone, meanwhile Haschwalt seems to be struggling.",
        chapterImagesHash: 'E936QKo',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-05-26',
    },
    {
        chapterNumber: 27,
        chapterCoverHash: 'RMVXpxr',
        chapterTitle: 'I am truly... truly free!',
        chapterDescription: "When Bambietta was sliced into pieces by Haschwalt's The Balance, she entered her inner world where she was forced to confront her weaknesses.",
        chapterImagesHash: 'zVYKNyb',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-06-03',
    },
    {
        chapterNumber: 28,
        chapterCoverHash: 'LzUjbDB',
        chapterTitle: "The Fear of Love's Light",
        chapterDescription: "After Bambietta's resurrection, Haschwalt and Bambietta both reached their highest potential, unleashing their most powerful abilities. Where's their limit?",
        chapterImagesHash: '7wRmHHI',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-06-18',
    },
    {
        chapterNumber: 29,
        chapterCoverHash: 'Oj3nidm',
        chapterTitle: "The Fear of Love's Light 2",
        chapterDescription: "Bambietta has done it, she has touched Haschwalt with her Bankai. What's her full ability?",
        chapterImagesHash: 'T10MRd0',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-06-18',
    },
    {
        chapterNumber: 30,
        chapterCoverHash: 'QiGgufU',
        chapterTitle: "Love Struck",
        chapterDescription: "During Bambietta's troubled battle against Haschwalt, Candice fully healed herself and continued exploring the underground prison.",
        chapterImagesHash: 'nkmspW2',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-06-27',
    },
    {
        chapterNumber: 31,
        chapterCoverHash: 'sf3lO84',
        chapterTitle: "Is that all you got?",
        chapterDescription: "Candice Catnipp versus Kisuke Urahara continues. Both getting extremely exhausted.",
        chapterImagesHash: 'kRr97yC',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-06-27',
    },
    {
        chapterNumber: 32,
        chapterCoverHash: 'v8Pmr01',
        chapterTitle: "Blended",
        chapterDescription: "After Candice cuts her arm off, she realises that Kisuke's nose is bleeding. While Candice tries to figure out what his ability does, Kisuke charges up massive Spirit Energy. Candice realised what he was doing and does the same.",
        chapterImagesHash: '2hQDozg',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-07-12',
    },
    {
        chapterNumber: 33,
        chapterCoverHash: 'w25ql79',
        chapterTitle: "Feel the electricity in the air?",
        chapterDescription: "After Kisuke and Candice both activated their Domain Expansions, their clash continues. 2 minutes and 11 seconds remain.",
        chapterImagesHash: 'gwERp9l',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-07-12',
    },
    {
        chapterNumber: 34,
        chapterCoverHash: 'aWis65S',
        chapterTitle: "Thunderclap",
        chapterDescription: "Kisuke seems to have knocked out Candice but she isn't giving up.",
        chapterImagesHash: 'VoZqX1K',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-08-15',
    },
    {
        chapterNumber: 35,
        chapterCoverHash: 'WbibFjb',
        chapterTitle: "Lighting doesn't strike the same place twice",
        chapterDescription: "Candice's Thunderclap seemed to have no effect on Kisuke and he hits her with a surprise attack.",
        chapterImagesHash: '0pppr4P',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-08-15',
    },
    {
        chapterNumber: 36,
        chapterCoverHash: 'nVhRJQc',
        chapterTitle: "Monster",
        chapterDescription: "Candice has casted her Maximum Output Electrocution and has destroyed their entire battlefield. Their fight has concluded.",
        chapterImagesHash: 'MJRpeTI',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-08-15',
    },
    {
        chapterNumber: 37,
        chapterCoverHash: 'cmYRd11',
        chapterTitle: "A Surprise Attack",
        chapterDescription: "Simultaneously during Kisuke and Candice's fight there's another battle happening on the surface.",
        chapterImagesHash: 'c5yLSF5',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-08-15',
    },
    {
        chapterNumber: 38,
        chapterCoverHash: 'BXZGo0n',
        chapterTitle: "Love Light's Gluttony",
        chapterDescription: "General Yamamoto surprises Liltoto and Giselle but that doesn't stop them to counter attack.",
        chapterImagesHash: 'BXlsNE8',
        chapterType: 'Draft',
        chapterReleaseDate: '2025-08-15',
    },
    {
        chapterNumber: 39,
        chapterCoverHash: 'HxeF7Ju',
        chapterTitle: "Love Light's Gluttony 2",
        chapterDescription: "Yamamoto is trapped inside Liltotto's domain, Love Light's Gluttony, and faces against its sure-hit effect, Battle Cast Alpha Skarner. Skarner is tougher than it looks, will Yamamoto find a way to defeat it?",
        chapterImagesHash: '9inoBIL',
        chapterType: 'Draft',
        chapterReleaseDate: '2026-12-24',
    },
];

const main = async () => {
    // NOTE: no deleteMany() here. Wiping the tables would delete users and
    // comments on every redeploy.

    // Admin user: identified by its unique email. `update: {}` means an existing
    // admin (and its possibly changed password) is left untouched.
    await prisma.user.upsert({
        where: { email: `${process.env.ADMIN_EMAIL}` },
        update: {},
        create: {
            username: `${process.env.ADMIN_USERNAME}`,
            email: `${process.env.ADMIN_EMAIL}`,
            password: await bcrypt.hash(`${process.env.ADMIN_PASSWORD}`, 12),
            role: 'admin',
        },
    });

    for (const chapter of chapters) {
        const data = {
            ...chapter,
            chapterReleaseDate: new Date(chapter.chapterReleaseDate),
        };

        await prisma.chapter.upsert({
            where: {
                chapterType_chapterNumber: {
                    chapterType: chapter.chapterType,
                    chapterNumber: chapter.chapterNumber,
                },
            },
            // Existing chapters are left alone. Use `update: data` instead if
            // edits to this file should overwrite what's in the database.
            update: {},
            create: data,
        });
    }

    console.log(`Seed finished (${chapters.length} chapters checked).`);
};

(async () => {
    try {
        await main();
        await prisma.$disconnect();
    } catch (error) {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    }
})();