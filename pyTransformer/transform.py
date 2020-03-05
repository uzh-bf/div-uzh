import json
"""Simple Python Script to transform the Data from our JSON Google Sheet export to a more machine readable format.
    This also creates the Filter JSON files needed do populate the Filter.
    The Inputfiles are expected to be placed in the same folder as the script and to be named "tools.json" and "media.json"
    The Outputfiles are named "tolls_re.json" "toolsFilter.json" and "media_re.json" "mediaFilter.json" """
with open("tools.json", 'r') as f:
  toolFilter = []
  toolVis = []
  toolOut = []
  toolSof = []
  toolPla = []

  items = json.load(f)
  for item in items:
    item.pop("added")
    item["name"] = item.pop("name")
    item["descshort"] = item.pop("beschreibungKurz1Satz")
    item["desclong"] = item.pop("beschreibungLangWenigeStze")
    item["datalocation"] = item.pop("datenstandortBitteWhlen").split(", ")
    item["licenceuni"] = item.pop("hochschullizenzVerfgbarBitteWhlen")
    item["licence"] = []
    item["link"] = item.pop("link")
    item["visualization"] = item.pop("outputtyp").split(", ")
    item["output"] = item.pop("outputfile").split(", ")
    item["mediatype"] = []
    item["style"] = []
    item["interactive"] = item.pop("interaktiverOutput")
    item["complexity"] = item.pop("komplexittBitteWhlen")
    item["selection"] = ""
    item["software"] = item.pop("softwareTypBitteWhlen").split(", ")
    item["plattform"] = item.pop("plattformBitteWhlen").split(", ")
    item["pricing"] = item.pop("kostenBitteWhlen")
    item["screenshot"] = item.pop("screenshots").lower().replace(" ", "_") + ".png"

    toolVis.extend(item["visualization"])
    toolOut.extend(item["output"])
    toolSof.extend(item["software"])
    toolPla.extend(item["plattform"])

  vis = {
    "title":"Visualisierungsform",
    "ref":"visualization",
    "items":sorted(set(toolVis)),
    "orConnection":false
  }
  out = {
    "title":"Output",
   "ref":"output",
    "items":sorted(set(toolOut)),
    "orConnection":false
  }
  sof = {
    "title":"Softwaretyp",
    "ref":"software",
    "items":sorted(set(toolSof)),
    "orConnection":false
  }
  pla = {
    "title":"Plattform",
    "ref":"plattform",
    "items":sorted(set(toolPla)),
    "orConnection":false
  }
  toolFilter.extend((vis, out, sof, pla))

  with open("toolsFilter.json", "w") as f:
    json.dump(toolFilter, f)

  with open("tools_re.json", "w") as f:
    json.dump(items, f)


with open("media.json", 'r') as f:
  mediaFilter = []
  mediaTyp = []
  mediaSty = []
  mediaLic = []

  items = json.load(f)
  for item in items:
    item.pop("timestamp")
    item["name"] = item.pop("name")
    item["descshort"] = item.pop("beschreibungKurz1Satz")
    item["desclong"] = item.pop("beschreibungLangWenigeStze")
    item["datalocation"] = []
    item["licenceuni"] = ""
    item["licence"] = item.pop("lizenz").split(", ")
    item["link"] = item.pop("link")
    item["visualization"] = []
    item["output"] = []
    item["mediatype"] = item.pop("medientypen").split(", ")
    item["style"] = item.pop("stil").split(", ")
    item["interactive"] = ""
    item["complexity"] = ""
    item["selection"] = item.pop("auswahl")
    item["software"] = []
    item["plattform"] = []
    item["pricing"] = item.pop("preis")
    item["screenshot"] = "./" + item.pop("screenshot").lower().replace(" ", "_") + ".png"

    mediaTyp.extend(item["mediatype"])
    mediaSty.extend(item["style"])
    mediaLic.extend(item["licence"])
    
  typ = {
    "title":"Medientyp",
    "ref":"mediatype",
    "items":sorted(set(mediaTyp)),
    "orConnection":false
  }
  sty = {
    "title":"Stil",
   "ref":"style",
    "items":sorted(set(mediaSty)),
    "orConnection":true
  }
  lic = {
    "title":"Lizenz",
    "ref":"licence",
    "items":sorted(set(mediaLic)),
    "orConnection":true
  }
  mediaFilter.extend((typ, sty, lic))
  
  with open("mediaFilter.json", "w") as f:
    json.dump(mediaFilter, f)

  with open("media_re.json", "w") as f:
    json.dump(items, f)
