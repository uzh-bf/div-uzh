import React from "react"
import {
  BuecherIcon,
  EinzelarbeitIcon,
  ForschungIcon,
  GruppenarbeitIcon,
  HauptgebaeudeIcon,
  MitarbeitendeIcon,
  ProfessorenIcon,
  StiftIcon,
  StudierendeIcon,
  StudiumIcon,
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

