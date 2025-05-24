import useTranslations from '../../../lib/useTranslations'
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
  id: string
  name: string
  icon: (color?: string, id?: string) => React.ReactNode
}

function useIconSupplier(
  id: string,
  messages: Record<string, any>,
  supplier: (color?: string, id?: string) => React.ReactNode
): IconBundleObject {
  const t = useTranslations({ messages })
  return { id, name: t(`icons.single.${id}`), icon: supplier }
}

function useIcons({ messages }: { messages: any }): IconBundleObject[] {
  const t = useTranslations({ messages })
  const icons = [
    useIconSupplier('books', messages, (color, id) => (
      <BuecherIcon fill={color} id={id} />
    )),
    useIconSupplier('individualWork', messages, (color, id) => (
      <EinzelarbeitIcon fill={color} id={id} />
    )),
    useIconSupplier('groupWork', messages, (color, id) => (
      <GruppenarbeitIcon fill={color} id={id} />
    )),
    useIconSupplier('professors', messages, (color, id) => (
      <ProfessorenIcon fill={color} id={id} />
    )),
    useIconSupplier('professors2', messages, (color, id) => (
      <Professoren2Icon fill={color} id={id} />
    )),
    useIconSupplier('students', messages, (color, id) => (
      <StudierendeIcon fill={color} id={id} />
    )),
    useIconSupplier('research', messages, (color, id) => (
      <ForschungIcon fill={color} id={id} />
    )),
    useIconSupplier('employees', messages, (color, id) => (
      <MitarbeitendeIcon fill={color} id={id} />
    )),
    useIconSupplier('pencil', messages, (color, id) => (
      <StiftIcon fill={color} id={id} />
    )),
    useIconSupplier('studies', messages, (color, id) => (
      <StudiumIcon fill={color} id={id} />
    )),
    useIconSupplier('mainBuilding', messages, (color, id) => (
      <HauptgebaeudeIcon fill={color} id={id} />
    )),
    useIconSupplier('computer', messages, (color, id) => (
      <ComputerIcon fill={color} id={id} />
    )),
    useIconSupplier('bank', messages, (color, id) => (
      <BankIcon fill={color} id={id} />
    )),
    useIconSupplier('definition', messages, (color, id) => (
      <DefinitionIcon fill={color} id={id} />
    )),
    useIconSupplier('digitization', messages, (color, id) => (
      <DigitalisierungIcon fill={color} id={id} />
    )),
    useIconSupplier('money', messages, (color, id) => (
      <GeldIcon fill={color} id={id} />
    )),
    useIconSupplier('innovation', messages, (color, id) => (
      <InnovationIcon fill={color} id={id} />
    )),
    useIconSupplier('laptop', messages, (color, id) => (
      <LaptopIcon fill={color} id={id} />
    )),
    useIconSupplier('learningObjectives', messages, (color, id) => (
      <LernzieleIcon fill={color} id={id} />
    )),
    useIconSupplier('process', messages, (color, id) => (
      <ProzessIcon fill={color} id={id} />
    )),
    useIconSupplier('smartphone', messages, (color, id) => (
      <SmartphoneIcon fill={color} id={id} />
    )),
    useIconSupplier('town', messages, (color, id) => (
      <StadtIcon fill={color} id={id} />
    )),
    useIconSupplier('tablet', messages, (color, id) => (
      <TabletIcon fill={color} id={id} />
    )),
    useIconSupplier('company', messages, (color, id) => (
      <UnternehmenIcon fill={color} id={id} />
    )),
    useIconSupplier('lecture', messages, (color, id) => (
      <VorlesungIcon fill={color} id={id} />
    )),
    useIconSupplier('lecture2', messages, (color, id) => (
      <Vorlesung2Icon fill={color} id={id} />
    )),
    useIconSupplier('lecture3', messages, (color, id) => (
      <Vorlesung3Icon fill={color} id={id} />
    )),
    useIconSupplier('lecture4', messages, (color, id) => (
      <Vorlesung4Icon fill={color} id={id} />
    )),
    useIconSupplier('tree', messages, (color, id) => (
      <BaumIcon fill={color} id={id} />
    )),
    useIconSupplier('mountain', messages, (color, id) => (
      <BergIcon fill={color} id={id} />
    )),
    useIconSupplier('dataAnalysis', messages, (color, id) => (
      <DatenanalyseIcon fill={color} id={id} />
    )),
    useIconSupplier('evaluationSurvey', messages, (color, id) => (
      <EvaluationUmfrageIcon fill={color} id={id} />
    )),
    useIconSupplier('experiment', messages, (color, id) => (
      <ExperimentIcon fill={color} id={id} />
    )),
    useIconSupplier('fire', messages, (color, id) => (
      <FeuerIcon fill={color} id={id} />
    )),
    useIconSupplier('river', messages, (color, id) => (
      <FlussIcon fill={color} id={id} />
    )),
    useIconSupplier('brain', messages, (color, id) => (
      <GehirnIcon fill={color} id={id} />
    )),
    useIconSupplier('network', messages, (color, id) => (
      <NetzwerkIcon fill={color} id={id} />
    )),
    useIconSupplier('legislation', messages, (color, id) => (
      <RechtssetzungIcon fill={color} id={id} />
    )),
    useIconSupplier('water', messages, (color, id) => (
      <WasserIcon fill={color} id={id} />
    )),
    useIconSupplier('wifiSymbol', messages, (color, id) => (
      <WifiIcon fill={color} id={id} />
    )),
    useIconSupplier('artificialIntelligence', messages, (color, id) => (
      <ArtificialIntelligenceIcon fill={color} id={id} />
    )),
    useIconSupplier('cloud', messages, (color, id) => (
      <CloudIcon fill={color} id={id} />
    )),
    useIconSupplier('faq', messages, (color, id) => (
      <FAQIcon fill={color} id={id} />
    )),
    useIconSupplier('finance', messages, (color, id) => (
      <FinanceIcon fill={color} id={id} />
    )),
    useIconSupplier('forum', messages, (color, id) => (
      <ForumIcon fill={color} id={id} />
    )),
    useIconSupplier('gameBasedLearning', messages, (color, id) => (
      <GameBasedLearningIcon fill={color} id={id} />
    )),
    useIconSupplier('gamification', messages, (color, id) => (
      <GamificationIcon fill={color} id={id} />
    )),
    useIconSupplier('examinationModePresence', messages, (color, id) => (
      <PruefungsformPraesenzIcon fill={color} id={id} />
    )),
    useIconSupplier('examinationModeRemote', messages, (color, id) => (
      <PruefungsformRemoteIcon fill={color} id={id} />
    )),
    useIconSupplier('sustainability', messages, (color, id) => (
      <SustainabilityIcon fill={color} id={id} />
    )),
    useIconSupplier('hybridTeaching', messages, (color, id) => (
      <UnterrichtsformHybridIcon fill={color} id={id} />
    )),
    useIconSupplier('hybridTeaching2', messages, (color, id) => (
      <UnterrichtsformHybrid2Icon fill={color} id={id} />
    )),
    useIconSupplier('presenceTeaching', messages, (color, id) => (
      <UnterrichtsformPraesenzIcon fill={color} id={id} />
    )),
    useIconSupplier('presenceTeaching2', messages, (color, id) => (
      <UnterrichtsformPraesenz2Icon fill={color} id={id} />
    )),
    useIconSupplier('remoteTeaching', messages, (color, id) => (
      <UnterrichtsformRemoteIcon fill={color} id={id} />
    )),
    useIconSupplier('remoteTeaching2', messages, (color, id) => (
      <UnterrichtsformRemote2Icon fill={color} id={id} />
    )),
  ]

  return icons.sort((a, b) => (a.id > b.id ? 1 : -1))
}

export default useIcons
