import React from "react"
import {
  BankIcon,
  BuecherIcon,
  ComputerIcon,
  DefinitionIcon,
  DigitalisierungIcon,
  EinzelarbeitIcon,
  ForschungIcon,
  GeldIcon,
  GruppenarbeitIcon,
  HauptgebaeudeIcon,
  InnovationIcon,
  LaptopIcon,
  LernzieleIcon,
  MitarbeitendeIcon,
  ProfessorenIcon,
  ProzessIcon,
  SmartphoneIcon,
  StadtIcon,
  StiftIcon,
  StudierendeIcon,
  StudiumIcon,
  TabletIcon,
  UnternehmenIcon,
  VorlesungIcon,
} from "./iconCollection"

export function getBundle() {
  let icons = [
    createIconSupplier("Bücher", (color, id) => <BuecherIcon fill={color} id={id}/>),
    createIconSupplier("Einzelarbeit", (color, id) => <EinzelarbeitIcon fill={color} id={id}/>),
    createIconSupplier("Gruppenarbeit", (color, id) => <GruppenarbeitIcon fill={color} id={id}/>),
    createIconSupplier("Professoren", (color, id) => <ProfessorenIcon fill={color} id={id}/>),
    createIconSupplier("Studierende", (color, id) => <StudierendeIcon fill={color} id={id}/>),
    createIconSupplier("Forschung", (color, id) => <ForschungIcon fill={color} id={id}/>),
    createIconSupplier("Mitarbeitende", (color, id) => <MitarbeitendeIcon fill={color} id={id}/>),
    createIconSupplier("Stift", (color, id) => <StiftIcon fill={color} id={id}/>),
    createIconSupplier("Studium", (color, id) => <StudiumIcon fill={color} id={id}/>),
    createIconSupplier("Hauptgebäude", (color, id) => <HauptgebaeudeIcon fill={color} id={id}/>),
    createIconSupplier("Computer", (color, id) => <ComputerIcon fill={color} id={id}/>),
    createIconSupplier("Bank", (color, id) => <BankIcon fill={color} id={id}/>),
    createIconSupplier("Definition", (color, id) => <DefinitionIcon fill={color} id={id}/>),
    createIconSupplier("Digitalisierung", (color, id) => <DigitalisierungIcon fill={color} id={id}/>),
    createIconSupplier("Geld", (color, id) => <GeldIcon fill={color} id={id}/>),
    createIconSupplier("Innovation", (color, id) => <InnovationIcon fill={color} id={id}/>),
    createIconSupplier("Laptop", (color, id) => <LaptopIcon fill={color} id={id}/>),
    createIconSupplier("Lernziele", (color, id) => <LernzieleIcon fill={color} id={id}/>),
    createIconSupplier("Prozess", (color, id) => <ProzessIcon fill={color} id={id}/>),
    createIconSupplier("Smartphone", (color, id) => <SmartphoneIcon fill={color} id={id}/>),
    createIconSupplier("Stadt", (color, id) => <StadtIcon fill={color} id={id}/>),
    createIconSupplier("Tablet", (color, id) => <TabletIcon fill={color} id={id}/>),
    createIconSupplier("Unternehmen", (color, id) => <UnternehmenIcon fill={color} id={id}/>),
    createIconSupplier("Vorlesung", (color, id) => <VorlesungIcon fill={color} id={id}/>),
  ]

  return icons.sort(compare)
}

function createIconSupplier(name, supplier) {
  return { name: name, icon: supplier }
}

function compare(a, b) {
  // Use toUpperCase() to ignore character casing
  const iconA = a.name.toUpperCase()
  const iconB = b.name.toUpperCase()

  let comparison = 0
  if (iconA > iconB) {
    comparison = 1
  } else if (iconA < iconB) {
    comparison = -1
  }
  return comparison
}

