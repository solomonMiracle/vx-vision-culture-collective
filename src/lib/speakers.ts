import anguera from "@/assets/speakers/anguera.png.asset.json";
import choi from "@/assets/speakers/choi.jpg.asset.json";
import aaen from "@/assets/speakers/aaen.jpg.asset.json";
import djerafi from "@/assets/speakers/djerafi.png.asset.json";
import wu from "@/assets/speakers/wu.jpg.asset.json";
import crockett from "@/assets/speakers/crockett.jpg.asset.json";
import han from "@/assets/speakers/han.jpg.asset.json";
import degens from "@/assets/speakers/degens.webp.asset.json";
import anguita from "@/assets/speakers/anguita.png.asset.json";
import ofem from "@/assets/speakers/ofem.jpg.asset.json";
import alabi from "@/assets/speakers/alabi.jpg.asset.json";
import perumal from "@/assets/speakers/perumal.jpg.asset.json";

export type Speaker = { name: string; title: string; org: string; bio: string; photo: string };

/** Keynote voices and technical supporters drawn from the ASSET Conference network. */
export const speakers: Speaker[] = [
  { name: "Prof. Jaume Anguera", title: "Founder and CTO", org: "Ignion, Barcelona", photo: anguera.url,
    bio: "IEEE Fellow and inventor of Antenna Booster Technology, with over 216 granted patents and technology inside more than 500 million devices." },
  { name: "Prof. Sang Choi", title: "Senior Research Scientist", org: "NASA Langley Research Center, USA", photo: choi.url,
    bio: "Over four decades at NASA Langley in space technology and advanced materials, and former Editor in Chief of Recent Progress in Space Technology." },
  { name: "Prof. Keeley Crockett", title: "Professor in Computational Intelligence", org: "Manchester Metropolitan University", photo: crockett.url,
    bio: "Chair of the IEEE Technical Committee SHIELD on the ethical, legal and human dimensions of AI, with 27 years in responsible AI." },
  { name: "Prof. Tarek Djerafi", title: "Professor, Advanced RF Systems", org: "INRS, Montréal, Canada", photo: djerafi.url,
    bio: "Leads research in reconfigurable RF and microwave systems, with more than 200 publications in leading IEEE journals and conferences." },
  { name: "Prof. Peter H. Aaen", title: "Professor of Electrical Engineering", org: "Colorado School of Mines, USA", photo: aaen.url,
    bio: "Former RF Division Manager at Freescale Semiconductor and Motorola, and an authority on RF modelling and measurement." },
  { name: "Prof. Zhipeng Wu", title: "Professor of Electrical and Electronic Engineering", org: "University of Manchester", photo: wu.url,
    bio: "Expert in antennas, microwave sensing, IoT and RFID traceability, with over 200 published papers." },
  { name: "Prof. Liangxiu Han", title: "Professor of Computer Science", org: "Manchester Metropolitan University", photo: han.url,
    bio: "Leads research in large scale data intelligence, machine learning and AI for health, agriculture and the environment." },
  { name: "Prof. Hans Degens", title: "Professor of Muscle Physiology", org: "Manchester Metropolitan University", photo: degens.url,
    bio: "Internationally recognised researcher on how ageing, training and hypoxia shape skeletal muscle function." },
  { name: "Dr. José V. Anguita", title: "Senior Research Fellow", org: "University of Surrey", photo: anguita.url,
    bio: "Advanced materials and nanotechnology researcher with industry experience at BAE Systems and Hewlett Packard and Agilent Technologies." },
  { name: "Dr. Etom Ofem", title: "Research, Evaluation and Insights Lead", org: "British Council", photo: ofem.url,
    bio: "Over 14 years driving evidence led development, enterprise support and climate programmes across Sub Saharan Africa." },
  { name: "Engr. Stephen Alabi", title: "Founder and Managing Director", org: "SmOp Cleantech, UK", photo: alabi.url,
    bio: "Leads SmOp Cleantech's strategy in green energy for telecoms infrastructure, and former ASSET Technical Programme Chair." },
  { name: "Balaji Perumal", title: "Director", org: "Anya Consulting Services, UK", photo: perumal.url,
    bio: "Technology and business consultant supporting digital transformation and innovation across UK organisations." },
];
