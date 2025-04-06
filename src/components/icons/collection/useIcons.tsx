import React from 'react'
import {
  ArtificialIntelligenceIcon,
  BankIcon,
  BaumIcon,
  BergIcon,
  BuecherIcon,
  CloudIcon,
  ComputerIcon,
  DatenanalyseIcon,
  DefinitionIcon,
  DigitalisierungIcon,
  EinzelarbeitIcon,
  EvaluationUmfrageIcon,
  ExperimentIcon,
  FAQIcon,
  FeuerIcon,
  FinanceIcon,
  FlussIcon,
  ForschungIcon,
  ForumIcon,
  GameBasedLearningIcon,
  GamificationIcon,
  GehirnIcon,
  GeldIcon,
  GruppenarbeitIcon,
  HauptgebaeudeIcon,
  InnovationIcon,
  LaptopIcon,
  LernzieleIcon,
  MitarbeitendeIcon,
  NetzwerkIcon,
  Professoren2Icon,
  ProfessorenIcon,
  ProzessIcon,
  PruefungsformPraesenzIcon,
  PruefungsformRemoteIcon,
  RechtssetzungIcon,
  SmartphoneIcon,
  StadtIcon,
  StiftIcon,
  StudierendeIcon,
  StudiumIcon,
  SustainabilityIcon,
  TabletIcon,
  UnternehmenIcon,
  UnterrichtsformHybrid2Icon,
  UnterrichtsformHybridIcon,
  UnterrichtsformPraesenz2Icon,
  UnterrichtsformPraesenzIcon,
  UnterrichtsformRemote2Icon,
  UnterrichtsformRemoteIcon,
  Vorlesung2Icon,
  Vorlesung3Icon,
  Vorlesung4Icon,
  VorlesungIcon,
  WasserIcon,
  WifiIcon,
} from './iconCollection'

export interface IconBundleObject {
  name: string
  nameEN: string
  icon: (color?: string, id?: string) => JSX.Element
}

function createIconSupplier(
  name: string,
  nameEN: string,
  supplier: (color?: string, id?: string) => JSX.Element
): IconBundleObject {
  return { name, nameEN, icon: supplier }
}

function compare(a: IconBundleObject, b: IconBundleObject) {
  const iconA = a.name.toUpperCase()
  const iconB = b.name.toUpperCase()

  if (iconA > iconB) {
    return 1
  }
  if (iconA < iconB) {
    return -1
  }
  return 0
}

function useIcons() {
  const icons = [
    createIconSupplier('Bücher', 'Books', (color, id) => (
      <BuecherIcon fill={color} id={id} />
    )),
    createIconSupplier('Einzelarbeit', 'Individual Work', (color, id) => (
      <EinzelarbeitIcon fill={color} id={id} />
    )),
    createIconSupplier('Gruppenarbeit', 'Group Work', (color, id) => (
      <GruppenarbeitIcon fill={color} id={id} />
    )),
    createIconSupplier('Professoren', 'Professors', (color, id) => (
      <ProfessorenIcon fill={color} id={id} />
    )),
    createIconSupplier("Professoren'", "Professors'", (color, id) => (
      <Professoren2Icon fill={color} id={id} />
    )),
    createIconSupplier('Studierende', 'Students', (color, id) => (
      <StudierendeIcon fill={color} id={id} />
    )),
    createIconSupplier('Forschung', 'Research', (color, id) => (
      <ForschungIcon fill={color} id={id} />
    )),
    createIconSupplier('Mitarbeitende', 'Employees', (color, id) => (
      <MitarbeitendeIcon fill={color} id={id} />
    )),
    createIconSupplier('Stift', 'Pencil', (color, id) => (
      <StiftIcon fill={color} id={id} />
    )),
    createIconSupplier('Studium', 'Studies', (color, id) => (
      <StudiumIcon fill={color} id={id} />
    )),
    createIconSupplier('Hauptgebäude', 'Main Building', (color, id) => (
      <HauptgebaeudeIcon fill={color} id={id} />
    )),
    createIconSupplier('Computer', 'Computer', (color, id) => (
      <ComputerIcon fill={color} id={id} />
    )),
    createIconSupplier('Bank', 'Bank', (color, id) => (
      <BankIcon fill={color} id={id} />
    )),
    createIconSupplier('Definition', 'Definition', (color, id) => (
      <DefinitionIcon fill={color} id={id} />
    )),
    createIconSupplier('Digitalisierung', 'Digitization', (color, id) => (
      <DigitalisierungIcon fill={color} id={id} />
    )),
    createIconSupplier('Geld', 'Money', (color, id) => (
      <GeldIcon fill={color} id={id} />
    )),
    createIconSupplier('Innovation', 'Innovation', (color, id) => (
      <InnovationIcon fill={color} id={id} />
    )),
    createIconSupplier('Laptop', 'Laptop', (color, id) => (
      <LaptopIcon fill={color} id={id} />
    )),
    createIconSupplier('Lernziele', 'Learning objectives', (color, id) => (
      <LernzieleIcon fill={color} id={id} />
    )),
    createIconSupplier('Prozess', 'Process', (color, id) => (
      <ProzessIcon fill={color} id={id} />
    )),
    createIconSupplier('Smartphone', 'Smartphone', (color, id) => (
      <SmartphoneIcon fill={color} id={id} />
    )),
    createIconSupplier('Stadt', 'Town', (color, id) => (
      <StadtIcon fill={color} id={id} />
    )),
    createIconSupplier('Tablet', 'Tablet', (color, id) => (
      <TabletIcon fill={color} id={id} />
    )),
    createIconSupplier('Unternehmen', 'Company', (color, id) => (
      <UnternehmenIcon fill={color} id={id} />
    )),
    createIconSupplier('Vorlesung', 'Lecture', (color, id) => (
      <VorlesungIcon fill={color} id={id} />
    )),
    createIconSupplier('Vorlesung', 'Lecture', (color, id) => (
      <Vorlesung2Icon fill={color} id={id} />
    )),
    createIconSupplier('Vorlesung', 'Lecture', (color, id) => (
      <Vorlesung3Icon fill={color} id={id} />
    )),
    createIconSupplier('Vorlesung', 'Lecture', (color, id) => (
      <Vorlesung4Icon fill={color} id={id} />
    )),
    createIconSupplier('Baum', 'Tree', (color, id) => (
      <BaumIcon fill={color} id={id} />
    )),
    createIconSupplier('Berg', 'Mountain', (color, id) => (
      <BergIcon fill={color} id={id} />
    )),
    createIconSupplier('Datenanalyse', 'Data Analysis', (color, id) => (
      <DatenanalyseIcon fill={color} id={id} />
    )),
    createIconSupplier(
      'Evaluation: Umfrage',
      'Evaluation: Survey',
      (color, id) => <EvaluationUmfrageIcon fill={color} id={id} />
    ),
    createIconSupplier('Experiment', 'Experiment', (color, id) => (
      <ExperimentIcon fill={color} id={id} />
    )),
    createIconSupplier('Feuer', 'Fire', (color, id) => (
      <FeuerIcon fill={color} id={id} />
    )),
    createIconSupplier('Fluss', 'River', (color, id) => (
      <FlussIcon fill={color} id={id} />
    )),
    createIconSupplier('Gehirn', 'Brain', (color, id) => (
      <GehirnIcon fill={color} id={id} />
    )),
    createIconSupplier('Netzwerk', 'Network', (color, id) => (
      <NetzwerkIcon fill={color} id={id} />
    )),
    createIconSupplier('Rechtssetzung', 'Legislation', (color, id) => (
      <RechtssetzungIcon fill={color} id={id} />
    )),
    createIconSupplier('Wasser', 'Water', (color, id) => (
      <WasserIcon fill={color} id={id} />
    )),
    createIconSupplier('Wifi-Symbol', 'Wifi Symbol', (color, id) => (
      <WifiIcon fill={color} id={id} />
    )),
    createIconSupplier(
      'Künstliche Intelligenz',
      'Artificial Intelligence',
      (color, id) => <ArtificialIntelligenceIcon fill={color} id={id} />
    ),
    createIconSupplier('Cloud', 'Cloud', (color, id) => (
      <CloudIcon fill={color} id={id} />
    )),
    createIconSupplier('FAQ', 'FAQ', (color, id) => (
      <FAQIcon fill={color} id={id} />
    )),
    createIconSupplier('Finance', 'Finance', (color, id) => (
      <FinanceIcon fill={color} id={id} />
    )),
    createIconSupplier('Forum', 'Forum', (color, id) => (
      <ForumIcon fill={color} id={id} />
    )),
    createIconSupplier(
      'Game-Based Learning',
      'Game-Based Learning',
      (color, id) => <GameBasedLearningIcon fill={color} id={id} />
    ),
    createIconSupplier('Gamification', 'Gamification', (color, id) => (
      <GamificationIcon fill={color} id={id} />
    )),
    createIconSupplier(
      'Prüfungsform Präsenz',
      'Examination Mode Presence',
      (color, id) => <PruefungsformPraesenzIcon fill={color} id={id} />
    ),
    createIconSupplier(
      'Prüfungsform Remote',
      'Examination Mode Remote',
      (color, id) => <PruefungsformRemoteIcon fill={color} id={id} />
    ),
    createIconSupplier('Sustainability', 'Sustainability', (color, id) => (
      <SustainabilityIcon fill={color} id={id} />
    )),
    createIconSupplier(
      'Unterrichtsform Hybrid',
      'Hybrid Teaching',
      (color, id) => <UnterrichtsformHybridIcon fill={color} id={id} />
    ),
    createIconSupplier(
      'Unterrichtsform Hybrid',
      'Hybrid Teaching',
      (color, id) => <UnterrichtsformHybrid2Icon fill={color} id={id} />
    ),
    createIconSupplier(
      'Unterrichtsform Präsenz',
      'Presence Teaching',
      (color, id) => <UnterrichtsformPraesenzIcon fill={color} id={id} />
    ),
    createIconSupplier(
      'Unterrichtsform Präsenz',
      'Presence Teaching',
      (color, id) => <UnterrichtsformPraesenz2Icon fill={color} id={id} />
    ),
    createIconSupplier(
      'Unterrichtsform Remote',
      'Remote Teaching',
      (color, id) => <UnterrichtsformRemoteIcon fill={color} id={id} />
    ),
    createIconSupplier(
      'Unterrichtsform Remote',
      'Remote Teaching',
      (color, id) => <UnterrichtsformRemote2Icon fill={color} id={id} />
    ),
  ]

  return icons.sort(compare)
}

export default useIcons
