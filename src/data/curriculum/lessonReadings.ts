/**
 * Readable source texts for curriculum lessons.
 * Excerpts are from public-domain editions (creeds, confessions, and older
 * English translations). Modern copyrighted books are recommended, not reproduced.
 */

import type { ContentPrimarySource } from './types'

const PD =
  'Public-domain text. Older spelling is kept where the edition uses it. Open the full text for the surrounding context.'

function reading(
  partial: Omit<ContentPrimarySource, 'kind' | 'rightsNote'> & { rightsNote?: string },
): ContentPrimarySource {
  return {
    kind: 'primary_source',
    rightsNote: partial.rightsNote ?? PD,
    ...partial,
  }
}

const APOSTLES = reading({
  authorOrBody: 'Western church tradition (received form)',
  work: "Apostles' Creed",
  approxDate: 'Received form solidified by late antiquity',
  context:
    'A baptismal confession of the Western church. The title marks apostolic content, not authorship by the Twelve in this final English form.',
  excerpt:
    'I believe in God the Father Almighty, Maker of heaven and earth.\n\nAnd in Jesus Christ his only Son our Lord; who was conceived by the Holy Ghost, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, dead, and buried; he descended into hell; the third day he rose again from the dead; he ascended into heaven, and sitteth on the right hand of God the Father Almighty; from thence he shall come to judge the quick and the dead.\n\nI believe in the Holy Ghost; the holy catholic Church; the communion of saints; the forgiveness of sins; the resurrection of the body; and the life everlasting. Amen.',
  significance:
    'A shared summary of the gospel story. Reformed churches often retain it as a ministerial confession under Scripture.',
  reference: "Book of Common Prayer (1662) traditional English form.",
  fullTextUrl: 'https://en.wikisource.org/wiki/Apostles%27_Creed',
})

const NICENE = reading({
  authorOrBody: 'Councils of Nicaea and Constantinople',
  work: 'Nicene Creed (Niceno-Constantinopolitan form)',
  approxDate: '325 / 381',
  context:
    'The creed confessed against Arian teaching that the Son is a creature. The liturgical form below is the received English of the later fourth-century text.',
  excerpt:
    'I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.\n\nAnd in one Lord Jesus Christ, the only-begotten Son of God, begotten of the Father before all worlds; God of God, Light of Light, very God of very God; begotten, not made, being of one substance with the Father, by whom all things were made.\n\nWho, for us men for our salvation, came down from heaven, and was incarnate by the Holy Spirit of the virgin Mary, and was made man; and was crucified also for us under Pontius Pilate; He suffered and was buried; and the third day He rose again, according to the Scriptures; and ascended into heaven, and sits on the right hand of the Father; and He shall come again, with glory, to judge the quick and the dead; whose kingdom shall have no end.\n\nAnd I believe in the Holy Ghost, the Lord and Giver of Life; who proceeds from the Father and the Son; who with the Father and the Son together is worshipped and glorified; who spoke by the prophets.\n\nAnd I believe one holy catholic and apostolic Church. I acknowledge one baptism for the remission of sins; and I look for the resurrection of the dead, and the life of the world to come. Amen.',
  significance:
    'Guards the gospel: the Son is true God, and the Spirit is worshiped with the Father and the Son. Scripture remains the final authority.',
  reference: 'Traditional English liturgical form of the Niceno-Constantinopolitan Creed.',
  fullTextUrl: 'https://www.ccel.org/creeds/nicene.creed.html',
})

const WCF_SCRIPTURE = reading({
  authorOrBody: 'Westminster Assembly',
  work: 'Westminster Confession of Faith, 1.1 and 1.10',
  approxDate: '1646',
  context:
    'The Assembly’s opening chapter states why Scripture is necessary and where final judgment in controversies of religion rests.',
  excerpt:
    'Although the light of nature, and the works of creation and providence do so far manifest the goodness, wisdom, and power of God, as to leave men unexcusable; yet are they not sufficient to give that knowledge of God, and of His will, which is necessary unto salvation. Therefore it pleased the Lord, at sundry times, and in divers manners, to reveal Himself, and to declare that His will unto His Church; and afterwards, for the better preserving and propagating of the truth, and for the more sure establishment and comfort of the Church against the corruption of the flesh, and the malice of Satan and of the world, to commit the same wholly unto writing: which maketh the Holy Scripture to be most necessary; those former ways of God’s revealing His will unto His people being now ceased.\n\nThe supreme judge by which all controversies of religion are to be determined, and all decrees of councils, opinions of ancient writers, doctrines of men, and private spirits, are to be examined, and in whose sentence we are to rest, can be no other but the Holy Spirit speaking in the Scripture.',
  significance:
    'A classic Reformed statement that Scripture, not church decree or private impression, is the final court of appeal.',
  reference: 'Westminster Confession of Faith, chapter 1.',
  fullTextUrl:
    'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
})

const WCF_DECREE = reading({
  authorOrBody: 'Westminster Assembly',
  work: 'Westminster Confession of Faith, 3.1–2',
  approxDate: '1646',
  context: 'The confession’s statement of God’s eternal decree, written to guard both sovereignty and human responsibility.',
  excerpt:
    'God, from all eternity, did, by the most wise and holy counsel of His own will, freely, and unchangeably ordain whatsoever comes to pass: yet so, as thereby neither is God the author of sin, nor is violence offered to the will of the creatures; nor is the liberty or contingency of second causes taken away, but rather established.\n\nAlthough God knows whatsoever may or can come to pass upon all supposed conditions, yet hath He not decreed anything because He foresaw it as future, or as that which would come to pass upon such conditions.',
  significance:
    'Read this beside the lesson on sovereignty. It refuses both chance and the idea that God sins when creatures sin.',
  reference: 'Westminster Confession of Faith, chapter 3.',
  fullTextUrl:
    'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
})

const WCF_JUSTIFICATION = reading({
  authorOrBody: 'Westminster Assembly',
  work: 'Westminster Confession of Faith, 11.1–2',
  approxDate: '1646',
  context: 'The Assembly’s definition of justification, written in the generation after the Reformation.',
  excerpt:
    'Those whom God effectually calleth, He also freely justifieth: not by infusing righteousness into them, but by pardoning their sins, and by accounting and accepting their persons as righteous; not for anything wrought in them, or done by them, but for Christ’s sake alone; nor by imputing faith itself, the act of believing, or any other evangelical obedience to them, as their righteousness; but by imputing the obedience and satisfaction of Christ unto them, they receiving and resting on Him and His righteousness, by faith; which faith they have not of themselves, it is the gift of God.\n\nFaith, thus receiving and resting on Christ and His righteousness, is the alone instrument of justification: yet is it not alone in the person justified, but is ever accompanied with all other saving graces, and is no dead faith, but worketh by love.',
  significance:
    'Justification is a pardon and a reckoning of Christ’s righteousness, received by faith, and faith that justifies is never idle.',
  reference: 'Westminster Confession of Faith, chapter 11.',
  fullTextUrl:
    'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
})

const WCF_PERSEVERANCE = reading({
  authorOrBody: 'Westminster Assembly',
  work: 'Westminster Confession of Faith, 17.1–2',
  approxDate: '1646',
  context: 'The confession on the perseverance of the saints.',
  excerpt:
    'They, whom God hath accepted in His Beloved, effectually called, and sanctified by His Spirit, can neither totally nor finally fall away from the state of grace, but shall certainly persevere therein to the end, and be eternally saved.\n\nThis perseverance of the saints depends not upon their own free will, but upon the immutability of the decree of election, flowing from the free and unchangeable love of God the Father; upon the efficacy of the merit and intercession of Jesus Christ, the abiding of the Spirit, and of the seed of God within them, and the nature of the covenant of grace: from all which ariseth also the certainty and infallibility thereof.',
  significance:
    'Assurance rests on God’s keeping, while the next paragraph of the same chapter warns that true believers can still fall into grievous sin.',
  reference: 'Westminster Confession of Faith, chapter 17.',
  fullTextUrl:
    'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
})

const CALVIN_KNOWLEDGE = reading({
  authorOrBody: 'John Calvin',
  work: 'Institutes of the Christian Religion, Book 1, Chapter 1',
  approxDate: '1559; John Allen translation',
  context:
    'Calvin opens the Institutes by joining the knowledge of God and the knowledge of ourselves. Allen’s English translation is public domain.',
  excerpt:
    'True and substantial wisdom principally consists of two parts, the knowledge of God, and the knowledge of ourselves. But, while these two branches of knowledge are so intimately connected, which of them precedes and produces the other, is not easy to discover. For, in the first place, no man can take a survey of himself but he must immediately turn to the contemplation of God, in whom he “lives and moves;” since it is evident that the talents which we possess are not from ourselves, and that our very existence is nothing but a subsistence in God alone.\n\nThe knowledge of ourselves, therefore, is not only an incitement to seek after God, but likewise a considerable assistance towards finding him. On the other hand, it is plain that no man can arrive at the true knowledge of himself, without having first contemplated the divine character, and then descended to the consideration of his own. For, such is the native pride of us all, we invariably esteem ourselves righteous, innocent, wise, and holy, till we are convinced, by clear proofs, of our unrighteousness, turpitude, folly, and impurity.',
  significance:
    'Calvin will not let theology become either self-help or abstract speculation. Knowing God and knowing ourselves belong together.',
  reference: 'Project Gutenberg eBook 45001, John Allen translation.',
  fullTextUrl: 'https://www.gutenberg.org/ebooks/45001',
})

/** lesson id → readings shown in the lesson itself */
export const LESSON_READINGS: Record<string, ContentPrimarySource[]> = {
  'scripture-inspiration': [WCF_SCRIPTURE],
  'scripture-authority': [WCF_SCRIPTURE],
  'scripture-sufficiency-clarity': [
    reading({
      authorOrBody: 'Westminster Assembly',
      work: 'Westminster Confession of Faith, 1.7',
      approxDate: '1646',
      context: 'The confession distinguishes what is plain in Scripture from what is harder, without denying that ordinary believers can read.',
      excerpt:
        'All things in Scripture are not alike plain in themselves, nor alike clear unto all: yet those things which are necessary to be known, believed, and observed for salvation, are so clearly propounded, and opened in some place of Scripture or other, that not only the learned, but the unlearned, in a due use of the ordinary means, may attain unto a sufficient understanding of them.',
      significance: 'Clarity is real, and it still calls for the ordinary means of reading, preaching, and teaching.',
      reference: 'Westminster Confession of Faith, 1.7.',
      fullTextUrl:
        'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
    }),
  ],
  'scripture-interpretation': [
    reading({
      authorOrBody: 'Westminster Assembly',
      work: 'Westminster Confession of Faith, 1.9',
      approxDate: '1646',
      context: 'The confession’s rule for interpreting a disputed passage.',
      excerpt:
        'The infallible rule of interpretation of Scripture is the Scripture itself: and therefore, when there is a question about the true and full sense of any Scripture (which is not manifold, but one), it must be searched and known by other places that speak more clearly.',
      significance: 'Clearer texts govern harder ones. The meaning of a passage is one, not a private invention.',
      reference: 'Westminster Confession of Faith, 1.9.',
      fullTextUrl:
        'https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
    }),
  ],
  'god-existence-knowability': [CALVIN_KNOWLEDGE],
  'god-trinity': [NICENE],
  'god-sovereignty-providence': [WCF_DECREE],
  'nature-of-man-creation-origins': [CALVIN_KNOWLEDGE],
  'christ-person-natures': [NICENE],
  'christ-incarnation-life': [
    reading({
      authorOrBody: 'Athanasius of Alexandria',
      work: 'On the Incarnation, §8',
      approxDate: 'c. 318–335; Robertson translation, NPNF',
      context:
        'Athanasius explains why the Word took a real human body. Translation: A. Robertson, Nicene and Post-Nicene Fathers, second series, vol. 4.',
      excerpt:
        'He took pity on our race, and had mercy on our infirmity, and condescended to our corruption, and, unable to bear that death should have the mastery — lest the creature should perish, and His Father\'s handiwork in men be spent for nought — He takes unto Himself a body, and that of no different sort from ours. For He did not simply will to become embodied, or will merely to appear. For if He willed merely to appear, He was able to effect His divine appearance by some other and higher means as well. But He takes a body of our kind, and not merely so, but from a spotless and stainless virgin, knowing not a man, a body clean and in very truth pure from intercourse of men.',
      significance: 'The incarnation is a real taking of our nature, undertaken for our rescue, not a disguise.',
      reference: 'NPNF second series, vol. 4.',
      fullTextUrl: 'https://www.newadvent.org/fathers/2802.htm',
    }),
  ],
  'christ-atonement': [
    reading({
      authorOrBody: 'Athanasius of Alexandria',
      work: 'On the Incarnation, §9',
      approxDate: 'c. 318–335; Robertson translation, NPNF',
      context: 'Athanasius ties the cross to death, substitution, and the defeat of corruption.',
      excerpt:
        'For the Word, perceiving that no otherwise could the corruption of men be undone save by death as a necessary condition, while it was impossible for the Word to suffer death, being immortal, and Son of the Father; to this end He takes to Himself a body capable of death, that it, by partaking of the Word Who is above all, might be worthy to die in the stead of all, and might, because of the Word which had come to dwell in it, remain incorruptible, and that thenceforth corruption might be stayed from all by the Grace of the Resurrection. Whence, by offering unto death the body He Himself had taken, as an offering and sacrifice free from any stain, straightway He put away death from all His peers by the offering of an equivalent.',
      significance: 'Read Athanasius beside the biblical texts on the lesson. He joins incarnation, death in our stead, and resurrection.',
      reference: 'NPNF second series, vol. 4.',
      fullTextUrl: 'https://www.newadvent.org/fathers/2802.htm',
    }),
  ],
  'salvation-election-calling': [WCF_DECREE],
  'salvation-justification': [WCF_JUSTIFICATION],
  'salvation-perseverance-glorification': [WCF_PERSEVERANCE],
  'gospel-christ-cross-resurrection': [APOSTLES],
  'gospel-god-creation-fall': [CALVIN_KNOWLEDGE],

  'early-apostolic-setting': [
    reading({
      authorOrBody: 'Philip Schaff',
      work: 'History of the Christian Church, vol. 1, §21',
      approxDate: '1858–1890; revised edition',
      context:
        'Schaff, a Reformed church historian, describes the apostolic age. His History is public domain; this paragraph is from the opening of his treatment of that age.',
      excerpt:
        'The apostolic period extends from the Day of Pentecost to the death of St. John, and covers about seventy years, from a.d. 30 to 100. The field of action is Palestine, and gradually extends over Syria, Asia Minor, Greece, and Italy. The most prominent centres are Jerusalem, Antioch, and Rome, which represent respectively the mother churches of Jewish, Gentile, and United Catholic Christianity. Next to them are Ephesus and Corinth. Ephesus acquired a special importance by the residence and labors of John, which made themselves felt during the second century through Polycarp and Irenaeus. Samaria, Damascus, Joppa, Caesarea, Tyre, Cyprus, the provinces of Asia Minor, Troas, Philippi, Thessalonica, Beraea, Athens, Crete, Patmos, Malta, Puteoli, come also into view as points where the Christian faith was planted.',
      significance:
        'Use Schaff as a Christian historian’s map of the age Acts narrates. Scripture remains the primary source; Schaff helps place the story.',
      reference: 'Schaff, History of the Christian Church, vol. 1.',
      fullTextUrl: 'https://www.ccel.org/ccel/schaff/history/1_ch03.htm',
      rightsNote:
        'Schaff’s History of the Christian Church is public domain. The CCEL electronic edition may carry its own site terms; the underlying history is free to read.',
    }),
  ],
  'early-persecution-expansion': [
    reading({
      authorOrBody: 'The church at Smyrna (traditional attribution)',
      work: 'The Martyrdom of Polycarp, chapter 9',
      approxDate: 'c. 155–160; Roberts and Donaldson translation, 1870',
      context:
        'A letter describing Polycarp’s arrest and confession. Translation from the Ante-Nicene Christian Library, vol. 1.',
      excerpt:
        'The proconsul urging him, and saying, “Swear, and I will set thee at liberty, reproach Christ;” Polycarp declared, “Eighty and six years have I served Him, and He never did me any injury: how then can I blaspheme my King and my Saviour?”',
      significance:
        'An early Christian account of martyrdom as confession of Christ. Honor the witness; do not treat the narrative as Scripture.',
      reference: 'Ante-Nicene Christian Library, vol. 1; Project Gutenberg eBook 77576.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/77576',
    }),
  ],
  'early-apostolic-fathers': [
    reading({
      authorOrBody: 'Clement of Rome (traditionally attributed)',
      work: '1 Clement, salutation and chapter 1',
      approxDate: 'c. 95–97; Roberts and Donaldson translation, 1870',
      context: 'Rome writes to Corinth during a schism. This is the opening of the letter.',
      excerpt:
        'The church of God which sojourns at Rome, to the church of God sojourning at Corinth, to them that are called and sanctified by the will of God, through our Lord Jesus Christ: Grace unto you, and peace, from Almighty God through Jesus Christ, be multiplied.\n\nOwing, dear brethren, to the sudden and successive calamitous events which have happened to ourselves, we feel that we have been somewhat tardy in turning our attention to the points respecting which you consulted us; and especially to that shameful and detestable sedition, utterly abhorrent to the elect of God, which a few rash and self-confident persons have kindled to such a pitch of frenzy, that your venerable and illustrious name, worthy to be universally loved, has suffered grievous injury. For who ever dwelt even for a short time among you, and did not find your faith to be as fruitful of virtue as it was firmly established? Who did not admire the sobriety and moderation of your godliness in Christ? Who did not proclaim the magnificence of your habitual hospitality? And who did not rejoice over your perfect and well-grounded knowledge?',
      significance:
        'A post-apostolic church letter using Scripture and pastoral appeal. Valuable history; not part of the canon.',
      reference: 'Project Gutenberg eBook 77576.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/77576',
    }),
    reading({
      authorOrBody: 'Ignatius of Antioch',
      work: 'Letter to the Smyrnaeans, chapter 1',
      approxDate: 'c. 110; Roberts and Donaldson translation, 1870',
      context: 'Ignatius writes on the way to martyrdom, insisting on the real flesh of Christ.',
      excerpt:
        'I glorify God, even Jesus Christ, who has given you such wisdom. For I have observed that ye are perfected in an immoveable faith, as if ye were nailed to the cross of our Lord Jesus Christ, both in the flesh and in the spirit, and are established in love through the blood of Christ, being fully persuaded with respect to our Lord, that He was truly of the seed of David according to the flesh, and the Son of God according to the will and power of God; that He was truly born of a virgin, was baptized by John, in order that all righteousness might be fulfilled by Him; and was truly, under Pontius Pilate and Herod the tetrarch, nailed to the cross for us in His flesh.',
      significance: 'Early witness that Christians confessed a real incarnation and a real crucifixion.',
      reference: 'Project Gutenberg eBook 77576.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/77576',
    }),
  ],
  'early-creeds': [
    APOSTLES,
    reading({
      authorOrBody: 'Irenaeus of Lyons',
      work: 'Against Heresies, Book 1, Chapter 10',
      approxDate: 'c. 180; Roberts and Rambaut translation, ANF vol. 1',
      context:
        'Irenaeus summarizes the church’s received faith against Gnostic teachers. Translation: Ante-Nicene Fathers, vol. 1 (1885).',
      excerpt:
        'The Church, though dispersed throughout the whole world, even to the ends of the earth, has received from the apostles and their disciples this faith: She believes in one God, the Father Almighty, Maker of heaven, and earth, and the sea, and all things that are in them; and in one Christ Jesus, the Son of God, who became incarnate for our salvation; and in the Holy Spirit, who proclaimed through the prophets the dispensations of God, and the advents, and the birth from a virgin, and the passion, and the resurrection from the dead, and the ascension into heaven in the flesh of the beloved Christ Jesus, our Lord, and His future manifestation from heaven in the glory of the Father to gather all things in one, and to raise up anew all flesh of the whole human race.',
      significance: 'A pre-Nicene rule of faith: one Creator, the incarnate Son, the Spirit, resurrection, and judgment.',
      reference: 'ANF vol. 1; full text at New Advent.',
      fullTextUrl: 'https://www.newadvent.org/fathers/0103110.htm',
    }),
  ],
  'early-nicaea-arian': [
    NICENE,
    reading({
      authorOrBody: 'Athanasius of Alexandria',
      work: 'On the Incarnation, §1',
      approxDate: 'c. 318–335; Robertson translation, NPNF',
      context: 'Athanasius introduces the treatise that defends the Word’s becoming man.',
      excerpt:
        'Come now, Macarius, and true lover of Christ, let us follow up the faith of our religion, and set forth also what relates to the Word\'s becoming Man, and to His divine Appearing among us, which Jews traduce and Greeks laugh to scorn, but we worship; in order that, all the more for the seeming low estate of the Word, your piety toward Him may be increased and multiplied. For the more He is mocked among the unbelieving, the more witness does He give of His own Godhead.',
      significance: 'Nicene faith is pastoral as well as doctrinal: the lowliness of the Word is the way of salvation.',
      reference: 'NPNF second series, vol. 4.',
      fullTextUrl: 'https://www.newadvent.org/fathers/2802.htm',
    }),
  ],

  'med-augustine-rome': [
    reading({
      authorOrBody: 'Augustine of Hippo',
      work: 'The City of God, Preface',
      approxDate: '413–426; Marcus Dods translation, 1871',
      context: 'Augustine begins the work written after the sack of Rome. Translation edited by Marcus Dods.',
      excerpt:
        'The glorious city of God is my theme in this work, which you, my dearest son Marcellinus, suggested, and which is due to you by my promise. I have undertaken its defence against those who prefer their own gods to the Founder of this city, — a city surpassingly glorious, whether we view it as it still lives by faith in this fleeting course of time, and sojourns as a stranger in the midst of the ungodly, or as it shall dwell in the fixed stability of its eternal seat, which it now with patience waits for, expecting until “righteousness shall return unto judgment,” and it obtain, by virtue of its excellence, final victory and perfect peace. A great work this, and an arduous; but God is my helper.',
      significance: 'Augustine writes as a pastor-theologian after a political shock: the church’s hope is God’s city, lived now as a pilgrimage.',
      reference: 'Project Gutenberg eBook 45304.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/45304',
    }),
    reading({
      authorOrBody: 'Augustine of Hippo',
      work: 'The City of God, Book 11, introduction',
      approxDate: '413–426; Dods translation',
      context: 'Augustine states the plan of the second half of the work: the origin and destiny of the two cities.',
      excerpt:
        'In truth, these two cities are entangled together in this world, and intermixed until the last judgment effect their separation. I now proceed to speak, as God shall help me, of the rise, progress, and end of these two cities; and what I write, I write for the glory of the city of God, that, being placed in comparison with the other, it may shine with a brighter lustre.',
      significance: 'The two cities are distinguished by loves, and in this age they live mixed together.',
      reference: 'Project Gutenberg eBook 45304.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/45304',
    }),
  ],
  'med-monasticism': [
    reading({
      authorOrBody: 'Benedict of Nursia',
      work: 'Rule of Saint Benedict, Prologue (opening)',
      approxDate: 'c. 530; traditional English rendering of a public-domain text',
      context:
        'Benedict opens the Rule as a father calling disciples to listen. The Latin Rule is ancient; older English translations are public domain. The lines below follow the common public-domain English of the Prologue’s first sentences.',
      excerpt:
        'Listen, O my son, to the precepts of thy master, and incline the ear of thy heart, and cheerfully receive and faithfully execute the admonitions of thy loving Father, that by the toil of obedience thou mayest return to Him from whom by the sloth of disobedience thou hast gone away.\n\nTo thee, therefore, my speech is now directed, who, giving up thine own will, takest up the strong and most excellent arms of obedience, to do battle for Christ the Lord, the true King.\n\nWe are, therefore, about to found a school of the Lord’s service, in which we hope to introduce nothing harsh or burdensome.',
      significance:
        'The Rule aims at ordered obedience to Christ. Read it as a historical spiritual classic, and test its counsels by Scripture.',
      reference: 'Public-domain English of the Rule, as hosted by CCEL.',
      fullTextUrl: 'https://www.ccel.org/ccel/benedict/rule.ii.html',
      rightsNote:
        'The Latin Rule is ancient. This English is the public-domain translation published by CCEL. Modern annotated editions may still be copyrighted.',
    }),
  ],
  'med-papacy-schism': [NICENE],
  'med-scholasticism': [
    reading({
      authorOrBody: 'Anselm of Canterbury',
      work: 'Proslogion, chapter 1 (opening)',
      approxDate: '1077–1078; older English translations are public domain',
      context:
        'Anselm’s prayer at the start of the Proslogion shows scholastic theology as faith seeking understanding. The wording below is a short public-domain rendering of the chapter’s opening appeal.',
      excerpt:
        'Up now, slight man! flee, for a little while, thy occupations; hide thyself, for a time, from thy disturbing thoughts. Cast aside, now, thy burdensome cares, and put away thy toilsome business. Yield room for some little time to God; and rest for a little time in him. Enter the inner chamber of thy mind; shut out all thoughts save that of God, and such as can aid thee in seeking him; close thy door and seek him. Speak now, my whole heart! speak now to God, saying, I seek thy face; thy face, Lord, will I seek (Psalms xxvii. 8).',
      significance:
        'Medieval theology at its best begins in prayer. Anselm seeks understanding after faith, not faith after autonomous proof.',
      reference: 'Sidney Norton Deane translation, public domain; CCEL.',
      fullTextUrl: 'https://www.ccel.org/ccel/anselm/basic_works.iii.ii.html',
      rightsNote:
        'Deane’s translation of Anselm is public domain. Modern annotated editions may still be copyrighted.',
    }),
  ],
  'med-pre-reformation': [
    reading({
      authorOrBody: 'John Foxe',
      work: 'Fox’s Book of Martyrs, on John Huss',
      approxDate: '1563; later public-domain English edition',
      context:
        'Foxe, a Protestant martyrologist, tells the story of pre-Reformation dissent. This edition is public domain on Project Gutenberg. Read him as a Christian historian of the martyrs, and weigh his judgments by the earlier record and by Scripture.',
      excerpt:
        'John Huss was born at Hussenitz, a village in Bohemia, about the year 1380. His parents gave him the best education their circumstances would admit; and having acquired a tolerable knowledge of the classics at a private school, he was removed to the university of Prague, where he soon gave strong proofs of his mental powers, and was remarkable for his diligence and application to study.\n\nIn these stations he discharged his duties with great fidelity; and became, at length, so conspicuous for his preaching, which was in conformity with the doctrines of Wickliffe, that it was not likely he could long escape the notice of the pope and his adherents, against whom he inveighed with no small degree of asperity.\n\nThe English reformist Wickliffe, had so kindled the light of reformation, that it began to illumine the darkest corners of popery and ignorance. His doctrines spread into Bohemia, and were well received by great numbers of people, but by none so particularly as John Huss, and his zealous friend and fellow-martyr, Jerom of Prague.',
      significance: 'Pre-Reformation protest is best studied from the period’s later Protestant historians and, where possible, the dissenters’ own writings.',
      reference: 'Project Gutenberg eBook 22400.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/22400',
      rightsNote: 'This Project Gutenberg edition of Foxe is public domain. Modern abridgements may be copyrighted.',
    }),
  ],

  'ref-luther': [
    reading({
      authorOrBody: 'Martin Luther',
      work: 'Ninety-Five Theses, 1–4',
      approxDate: '1517; Jacobs translation, 1915',
      context:
        'Luther’s academic protest against indulgence preaching. Translation: Henry Eyster Jacobs, Works of Martin Luther, vol. 1 (1915).',
      excerpt:
        'Our Lord and Master Jesus Christ, when He said Poenitentiam agite, willed that the whole life of believers should be repentance.\n\nThis word cannot be understood to mean sacramental penance, i. e., confession and satisfaction, which is administered by the priests.\n\nYet it means not inward repentance only; nay, there is no inward repentance which does not outwardly work divers mortifications of the flesh.\n\nThe penalty of sin, therefore, continues so long as hatred of self continues; for this is the true inward repentance, and continues until our entrance into the kingdom of heaven.',
      significance:
        'The Theses begin with repentance as the whole life of faith, before the later and clearer confession of justification by faith alone.',
      reference: 'Wikisource: Works of Martin Luther, Disputation on Indulgences.',
      fullTextUrl:
        'https://en.wikisource.org/wiki/Works_of_Martin_Luther,_with_introductions_and_notes/Volume_1/Disputation_on_Indulgences',
    }),
  ],
  'ref-zwingli-calvin': [CALVIN_KNOWLEDGE],
  'ref-english-anabaptists': [
    reading({
      authorOrBody: 'John Foxe',
      work: 'Acts and Monuments (Book of Martyrs)',
      approxDate: '1563 and later editions',
      context:
        'Foxe collected narratives of English dissent and martyrdom. Read a public-domain edition for the English Reformation’s cost and its Bible-centered piety.',
      excerpt:
        'The followers of Wickliffe, then called Lollards, were become extremely numerous, and the clergy were so vexed to see them increase whatever power or influence they might have to molest them in an underhand manner, they had no authority by law to put them to death. However, the clergy embraced the favourable opportunity, and prevailed upon the king to suffer a bill to be brought into parliament, by which all Lollards who remained obstinate, should be delivered over to the secular power, and burnt as heretics. This act was the first in Britain for the burning of people for their religious sentiments; it passed in the year 1401, and was soon after put into execution.',
      significance: 'English reform was carried by translation, preaching, and costly confession, not only by royal policy.',
      reference: 'Project Gutenberg editions of Foxe.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/22400',
    }),
  ],
  'ref-trent': [WCF_JUSTIFICATION],
  'ref-puritans-westminster': [WCF_SCRIPTURE, WCF_JUSTIFICATION],

  'mod-pietism-awakening': [
    reading({
      authorOrBody: 'Jonathan Edwards',
      work: 'A Faithful Narrative of the Surprising Work of God',
      approxDate: '1737',
      context:
        'Edwards describes the Northampton awakening. His works are public domain. Read his own account rather than a later summary alone.',
      excerpt:
        'Having seen your letter to my honoured uncle Williams of Hatfield, of July 20, wherein you inform him of the notice that has been taken of the late wonderful work of God, in this and some other towns in this country, by the Rev. Dr. Watts, and Dr. Guyse, of London, and the congregation to which the last of these preached on a monthly day of solemn prayer; as also, of your desire to be more perfectly acquainted with it, by some of us on the spot: and having been since informed by my uncle Williams that you desire me to undertake it; I would now do it, in as just and faithful a manner as in me lies.',
      significance: 'Edwards writes as an eyewitness pastor. Read the Narrative itself, then his later tests of true religious affections.',
      reference: 'Edwards, A Faithful Narrative (1736/1737), public domain.',
      fullTextUrl: 'https://www.ccel.org/ccel/edwards/works1/works1.viii.i.html',
      rightsNote: 'Edwards’s eighteenth-century works are public domain. Modern edited reprints may add copyrighted notes.',
    }),
  ],
  'mod-missions': [
    reading({
      authorOrBody: 'William Carey',
      work: 'An Enquiry into the Obligations of Christians to Use Means for the Conversion of the Heathens',
      approxDate: '1792',
      context: 'Carey’s Enquiry is a founding text of the modern Protestant missionary movement and is public domain.',
      excerpt:
        'Our Lord Jesus Christ, a little before his departure, commissioned his apostles to Go, and teach all nations; or, as another evangelist expresses it, Go into all the world, and preach the gospel to every creature. This commission was as extensive as possible, and laid them under obligation to disperse themselves into every country of the habitable globe, and preach to all the inhabitants, without exception, or limitation. They accordingly went forth in obedience to the command, and the power of God evidently wrought with them.',
      significance: 'Carey ties mission to Christ’s command and to ordinary Christian obedience.',
      reference: 'Project Gutenberg eBook 11449.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/11449',
      rightsNote: 'Carey’s 1792 Enquiry is public domain.',
    }),
  ],
  'mod-spurgeon-downgrade': [
    reading({
      authorOrBody: 'Charles Haddon Spurgeon',
      work: 'Sermons and the Downgrade articles',
      approxDate: '1850s–1890s',
      context: 'Spurgeon’s sermons and many of his published articles are public domain.',
      excerpt:
        'Of the things which I have spoken unto you these many years, this is the sum. Within the circle of these words my theology is contained, so far as it refers to the salvation of men. I rejoice also to remember that those of my family who were ministers of Christ before me preached this doctrine, and none other. My father, who is still able to bear his personal testimony for his Lord, knows no other doctrine, neither did his father before him.',
      significance: 'Spurgeon’s published sermon “All of Grace” (on Ephesians 2:8) shows the gospel center he defended. The sermon was published in 1915 and is public domain in the United States.',
      reference: 'Spurgeon, sermon no. 3479, “All of Grace.”',
      fullTextUrl: 'https://www.spurgeon.org/sermons/all-of-grace',
      rightsNote: 'Many Spurgeon texts are public domain. Site formatting and modern notes may have separate terms.',
    }),
  ],
  'mod-liberalism-inerrancy': [WCF_SCRIPTURE],
  'mod-global-church': [
    reading({
      authorOrBody: 'William Carey',
      work: 'An Enquiry (missions classic, for the global church’s roots)',
      approxDate: '1792',
      context: 'The modern missionary movement helped carry Protestant faith beyond Europe. Carey remains a primary Protestant source.',
      excerpt:
        'Our Lord Jesus Christ, a little before his departure, commissioned his apostles to Go, and teach all nations; or, as another evangelist expresses it, Go into all the world, and preach the gospel to every creature. This commission was as extensive as possible, and laid them under obligation to disperse themselves into every country of the habitable globe, and preach to all the inhabitants, without exception, or limitation.',
      significance: 'World Christianity is the Great Commission continuing. Carey’s Enquiry remains a primary Protestant source.',
      reference: 'Project Gutenberg eBook 11449.',
      fullTextUrl: 'https://www.gutenberg.org/ebooks/11449',
    }),
  ],

  'apologetics-god-exists': [
    reading({
      authorOrBody: 'Anselm of Canterbury',
      work: 'Proslogion, chapter 2 (argument)',
      approxDate: '1077–1078',
      context: 'Anselm’s famous prayer-argument that God is that than which nothing greater can be conceived.',
      excerpt:
        'And so, Lord, do thou, who dost give understanding to faith, give me, so far as thou knowest it to be profitable, to understand that thou art as we believe; and that thou art that which we believe. And indeed, we believe that thou art a being than which nothing greater can be conceived. Or is there no such nature, since the fool hath said in his heart, there is no God? (Psalms xiv. 1).',
      significance: 'A classic Christian argument. Weigh it as philosophy under Scripture, not as a substitute for the gospel.',
      reference: 'Deane translation, Proslogium chapter 2.',
      fullTextUrl: 'https://www.ccel.org/ccel/anselm/basic_works.iii.iii.html',
      rightsNote: 'Deane’s translation of Anselm is public domain.',
    }),
  ],
  'apologetics-resurrection': [
    reading({
      authorOrBody: 'Tacitus',
      work: 'Annals 15.44',
      approxDate: 'c. 116; Church and Brodribb translation',
      context: 'A hostile Roman historian notices Christians and the execution of Christus under Pilate.',
      excerpt:
        'Christus, from whom the name had its origin, suffered the extreme penalty during the reign of Tiberius at the hands of one of our procurators, Pontius Pilatus, and a most mischievous superstition, thus checked for the moment, again broke out not only in Judaea, the first source of the evil, but even in Rome, where all things hideous and shameful from every part of the world find their centre and become popular.',
      significance: 'Useful historical corroboration of the crucifixion under Pilate. It does not replace the apostolic witness to the resurrection.',
      reference: 'Church and Brodribb translation of the Annals (public domain).',
      fullTextUrl: 'https://en.wikisource.org/wiki/The_Annals_(Tacitus)/Book_15',
      rightsNote: 'Older English translations of Tacitus are public domain. Modern annotated editions may be copyrighted.',
    }),
  ],
}

/** Recommended Christian books. Copyrighted titles are named for the reader; their text is not copied here. */
export const LESSON_RECOMMENDED_READING: Record<string, string[]> = {
  'scripture-inspiration': [
    'Wayne Grudem, Systematic Theology, chapters on the Word of God — modern book, read your own copy.',
    'B. B. Warfield, The Inspiration and Authority of the Bible — older essays, often available in public-domain or library editions.',
  ],
  'god-trinity': [
    'Philip Schaff, The Creeds of Christendom — public domain histories of the creeds: https://www.ccel.org/ccel/schaff/creeds1.html',
  ],
  'early-apostolic-setting': [
    'Philip Schaff, History of the Christian Church, vol. 1 — https://www.ccel.org/ccel/schaff/history/1_ch03.htm',
    'Justo González, The Story of Christianity, vol. 1 — modern survey; read alongside Schaff.',
    'Nick Needham, 2,000 Years of Christ’s Power, vol. 1 — modern narrative history.',
  ],
  'early-persecution-expansion': [
    'Read Tacitus, Annals 15.44, and Pliny, Letters 10.96–97, in public-domain translations.',
    'Philip Schaff, History of the Christian Church, vol. 2, on the persecutions — https://www.ccel.org/ccel/schaff/hcc2.html',
  ],
  'early-apostolic-fathers': [
    'The Apostolic Fathers, Roberts and Donaldson translation — https://www.gutenberg.org/ebooks/77576',
    'J. B. Lightfoot, The Apostolic Fathers — older edition, public domain.',
  ],
  'early-creeds': [
    'Philip Schaff, The Creeds of Christendom, vol. 1 — https://www.ccel.org/ccel/schaff/creeds1.html',
  ],
  'early-nicaea-arian': [
    'Athanasius, On the Incarnation — https://www.newadvent.org/fathers/2802.htm',
    'Philip Schaff, History of the Christian Church, vol. 3 — https://www.ccel.org/ccel/schaff/hcc3.html',
  ],
  'med-augustine-rome': [
    'Augustine, The City of God, Dods translation — https://www.gutenberg.org/ebooks/45304',
    'Augustine, Confessions — https://www.gutenberg.org/ebooks/3296',
  ],
  'med-monasticism': [
    'Rule of Saint Benedict — https://www.ccel.org/ccel/benedict/rule.ii.html',
  ],
  'med-papacy-schism': [
    'Philip Schaff, History of the Christian Church, vols. 4–5, on the medieval papacy and the schism.',
  ],
  'med-scholasticism': [
    'Anselm, Proslogion and Cur Deus Homo — public-domain translations via CCEL.',
    'Aquinas, Summa Theologiae, older Dominican translation — public domain.',
  ],
  'med-pre-reformation': [
    'John Foxe, Acts and Monuments — https://www.gutenberg.org/ebooks/22400',
  ],
  'ref-luther': [
    'Luther, Ninety-Five Theses — public-domain translation linked in the lesson reading.',
    'Luther, The Freedom of a Christian (1520) — public-domain translations.',
    'Roland Bainton, Here I Stand — modern biography.',
  ],
  'ref-zwingli-calvin': [
    'Calvin, Institutes, Allen translation — https://www.gutenberg.org/ebooks/45001',
    'Calvin, Institutes, Beveridge translation — https://www.ccel.org/ccel/calvin/institutes.html',
  ],
  'ref-english-anabaptists': [
    'Foxe, Acts and Monuments — https://www.gutenberg.org/ebooks/22400',
    'The Schleitheim Confession (1527) — public-domain Anabaptist text; read it and compare with magisterial Reformers.',
  ],
  'ref-trent': [
    'Westminster Confession of Faith, chapter 11, on justification — linked in the lesson.',
    'Canons of the Council of Trent on justification — read a public-domain translation for the Catholic definition itself.',
  ],
  'ref-puritans-westminster': [
    'Westminster Confession of Faith — https://en.wikisource.org/wiki/The_Confession_of_Faith_of_the_Assembly_of_Divines_at_Westminster',
    'Second London Baptist Confession (1689) — public domain; compare with Westminster on baptism and the church.',
  ],
  'mod-pietism-awakening': [
    'Jonathan Edwards, A Faithful Narrative — https://www.ccel.org/ccel/edwards/works1/works1.viii.i.html',
    'Edwards, Religious Affections — public domain.',
  ],
  'mod-missions': [
    'William Carey, An Enquiry — https://www.gutenberg.org/ebooks/11449',
  ],
  'mod-spurgeon-downgrade': [
    'Spurgeon sermon library — https://www.spurgeon.org/resource-library/sermons/',
  ],
  'mod-liberalism-inerrancy': [
    'J. Gresham Machen, Christianity and Liberalism (1923) — check the edition’s copyright status before copying; widely read.',
    'The Chicago Statement on Biblical Inerrancy (1978) — modern document; read the official text.',
  ],
  'salvation-justification': [
    'Westminster Confession, chapter 11.',
    'John Owen or older Reformed treatments of justification in public-domain editions, alongside a modern systematic theology you own.',
  ],
  'apologetics-resurrection': [
    'Read 1 Corinthians 15 with the Gospel resurrection narratives.',
    'William Lane Craig or other modern resurrection scholarship — copyrighted; use a library copy.',
  ],
}

export function readingsForLesson(lessonId: string): ContentPrimarySource[] {
  return LESSON_READINGS[lessonId] ?? []
}

export function recommendedReadingForLesson(lessonId: string): string[] {
  return LESSON_RECOMMENDED_READING[lessonId] ?? []
}
