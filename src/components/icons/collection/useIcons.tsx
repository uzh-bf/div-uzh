import useTranslations from '../../../lib/useTranslations'
import {
  AccessibilityIcon,
  AIGeneratedContentIcon,
  ArchiveIcon,
  ArtificialIntelligenceIcon,
  AwardIcon,
  Bank2Icon,
  BankIcon,
  BaumIcon,
  BergIcon,
  BuecherIcon,
  CalendarIcon,
  ChatbotIcon,
  CloudIcon,
  CollaborationIcon,
  CommunicationIcon,
  CompetencyIcon,
  ComputerIcon,
  DatenanalyseIcon,
  DefinitionIcon,
  DigitalisierungIcon,
  DigitalSkillsIcon,
  DownloadButtonIcon,
  EinzelarbeitIcon,
  EvaluationUmfrageIcon,
  ExperimentIcon,
  EyeIcon,
  FAQIcon,
  FeedbackIcon,
  FeuerIcon,
  FinanceIcon,
  FlussIcon,
  ForschungIcon,
  ForumIcon,
  GameBasedLearningIcon,
  GamificationIcon,
  GehirnIcon,
  GeldIcon,
  GlobalIcon,
  GruppenarbeitIcon,
  HandshakeIcon,
  HauptgebaeudeIcon,
  IdeaIcon,
  InnovationIcon,
  InsuranceIcon,
  LaptopIcon,
  LernzieleIcon,
  LocationIcon,
  MitarbeitendeIcon,
  NationalIcon,
  NetzwerkIcon,
  PerformanceIcon,
  PlanetEarthIcon,
  ProfessionalIcon,
  Professoren2Icon,
  ProfessorenIcon,
  ProzessIcon,
  PruefungsformPraesenzIcon,
  PruefungsformRemoteIcon,
  RechtssetzungIcon,
  ScholarIcon,
  SharePriceIcon,
  SmartphoneIcon,
  StadtIcon,
  StiftIcon,
  StudierendeIcon,
  StudiumIcon,
  SustainabilityIcon,
  TabletIcon,
  TeamIcon,
  TimeIcon,
  UnternehmenIcon,
  UnterrichtsformHybrid2Icon,
  UnterrichtsformHybridIcon,
  UnterrichtsformPraesenz2Icon,
  UnterrichtsformPraesenzIcon,
  UnterrichtsformRemote2Icon,
  UnterrichtsformRemoteIcon,
  VisionIcon,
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
  icon: (id: string, color?: string) => React.ReactNode
}

function useIconSupplier(
  id: string,
  messages: Record<string, any>,
  supplier: (id: string, color?: string) => React.ReactNode
): IconBundleObject {
  const t = useTranslations({ messages })
  return { id, name: t(`icons.single.${id}`), icon: supplier }
}

function useIcons({
  messages,
}: {
  messages: Record<string, any>
}): IconBundleObject[] {
  const t = useTranslations({ messages })
  const icons = [
    useIconSupplier('books', messages, (id, color) => (
      <BuecherIcon id={id} fill={color} />
    )),
    useIconSupplier('individualWork', messages, (id, color) => (
      <EinzelarbeitIcon id={id} fill={color} />
    )),
    useIconSupplier('groupWork', messages, (id, color) => (
      <GruppenarbeitIcon id={id} fill={color} />
    )),
    useIconSupplier('professors', messages, (id, color) => (
      <ProfessorenIcon id={id} fill={color} />
    )),
    useIconSupplier('professors2', messages, (id, color) => (
      <Professoren2Icon id={id} fill={color} />
    )),
    useIconSupplier('students', messages, (id, color) => (
      <StudierendeIcon id={id} fill={color} />
    )),
    useIconSupplier('research', messages, (id, color) => (
      <ForschungIcon id={id} fill={color} />
    )),
    useIconSupplier('employees', messages, (id, color) => (
      <MitarbeitendeIcon id={id} fill={color} />
    )),
    useIconSupplier('pencil', messages, (id, color) => (
      <StiftIcon id={id} fill={color} />
    )),
    useIconSupplier('studies', messages, (id, color) => (
      <StudiumIcon id={id} fill={color} />
    )),
    useIconSupplier('mainBuilding', messages, (id, color) => (
      <HauptgebaeudeIcon id={id} fill={color} />
    )),
    useIconSupplier('computer', messages, (id, color) => (
      <ComputerIcon id={id} fill={color} />
    )),
    useIconSupplier('bank', messages, (id, color) => (
      <BankIcon id={id} fill={color} />
    )),
    useIconSupplier('definition', messages, (id, color) => (
      <DefinitionIcon id={id} fill={color} />
    )),
    useIconSupplier('digitization', messages, (id, color) => (
      <DigitalisierungIcon id={id} fill={color} />
    )),
    useIconSupplier('money', messages, (id, color) => (
      <GeldIcon id={id} fill={color} />
    )),
    useIconSupplier('innovation', messages, (id, color) => (
      <InnovationIcon id={id} fill={color} />
    )),
    useIconSupplier('laptop', messages, (id, color) => (
      <LaptopIcon id={id} fill={color} />
    )),
    useIconSupplier('learningObjectives', messages, (id, color) => (
      <LernzieleIcon id={id} fill={color} />
    )),
    useIconSupplier('process', messages, (id, color) => (
      <ProzessIcon id={id} fill={color} />
    )),
    useIconSupplier('smartphone', messages, (id, color) => (
      <SmartphoneIcon id={id} fill={color} />
    )),
    useIconSupplier('town', messages, (id, color) => (
      <StadtIcon id={id} fill={color} />
    )),
    useIconSupplier('tablet', messages, (id, color) => (
      <TabletIcon id={id} fill={color} />
    )),
    useIconSupplier('company', messages, (id, color) => (
      <UnternehmenIcon id={id} fill={color} />
    )),
    useIconSupplier('lecture', messages, (id, color) => (
      <VorlesungIcon id={id} fill={color} />
    )),
    useIconSupplier('lecture2', messages, (id, color) => (
      <Vorlesung2Icon id={id} fill={color} />
    )),
    useIconSupplier('lecture3', messages, (id, color) => (
      <Vorlesung3Icon id={id} fill={color} />
    )),
    useIconSupplier('lecture4', messages, (id, color) => (
      <Vorlesung4Icon id={id} fill={color} />
    )),
    useIconSupplier('tree', messages, (id, color) => (
      <BaumIcon id={id} fill={color} />
    )),
    useIconSupplier('mountain', messages, (id, color) => (
      <BergIcon id={id} fill={color} />
    )),
    useIconSupplier('dataAnalysis', messages, (id, color) => (
      <DatenanalyseIcon id={id} fill={color} />
    )),
    useIconSupplier('evaluationSurvey', messages, (id, color) => (
      <EvaluationUmfrageIcon id={id} fill={color} />
    )),
    useIconSupplier('experiment', messages, (id, color) => (
      <ExperimentIcon id={id} fill={color} />
    )),
    useIconSupplier('fire', messages, (id, color) => (
      <FeuerIcon id={id} fill={color} />
    )),
    useIconSupplier('river', messages, (id, color) => (
      <FlussIcon id={id} fill={color} />
    )),
    useIconSupplier('brain', messages, (id, color) => (
      <GehirnIcon id={id} fill={color} />
    )),
    useIconSupplier('network', messages, (id, color) => (
      <NetzwerkIcon id={id} fill={color} />
    )),
    useIconSupplier('legislation', messages, (id, color) => (
      <RechtssetzungIcon id={id} fill={color} />
    )),
    useIconSupplier('water', messages, (id, color) => (
      <WasserIcon id={id} fill={color} />
    )),
    useIconSupplier('wifiSymbol', messages, (id, color) => (
      <WifiIcon id={id} fill={color} />
    )),
    useIconSupplier('artificialIntelligence', messages, (id, color) => (
      <ArtificialIntelligenceIcon id={id} fill={color} />
    )),
    useIconSupplier('cloud', messages, (id, color) => (
      <CloudIcon id={id} fill={color} />
    )),
    useIconSupplier('faq', messages, (id, color) => (
      <FAQIcon id={id} fill={color} />
    )),
    useIconSupplier('finance', messages, (id, color) => (
      <FinanceIcon id={id} fill={color} />
    )),
    useIconSupplier('forum', messages, (id, color) => (
      <ForumIcon id={id} fill={color} />
    )),
    useIconSupplier('gameBasedLearning', messages, (id, color) => (
      <GameBasedLearningIcon id={id} fill={color} />
    )),
    useIconSupplier('gamification', messages, (id, color) => (
      <GamificationIcon id={id} fill={color} />
    )),
    useIconSupplier('examinationModePresence', messages, (id, color) => (
      <PruefungsformPraesenzIcon id={id} fill={color} />
    )),
    useIconSupplier('examinationModeRemote', messages, (id, color) => (
      <PruefungsformRemoteIcon id={id} fill={color} />
    )),
    useIconSupplier('sustainability', messages, (id, color) => (
      <SustainabilityIcon id={id} fill={color} />
    )),
    useIconSupplier('hybridTeaching', messages, (id, color) => (
      <UnterrichtsformHybridIcon id={id} fill={color} />
    )),
    useIconSupplier('hybridTeaching2', messages, (id, color) => (
      <UnterrichtsformHybrid2Icon id={id} fill={color} />
    )),
    useIconSupplier('presenceTeaching', messages, (id, color) => (
      <UnterrichtsformPraesenzIcon id={id} fill={color} />
    )),
    useIconSupplier('presenceTeaching2', messages, (id, color) => (
      <UnterrichtsformPraesenz2Icon id={id} fill={color} />
    )),
    useIconSupplier('remoteTeaching', messages, (id, color) => (
      <UnterrichtsformRemoteIcon id={id} fill={color} />
    )),
    useIconSupplier('remoteTeaching2', messages, (id, color) => (
      <UnterrichtsformRemote2Icon id={id} fill={color} />
    )),
    useIconSupplier('accessibility', messages, (id, color) => (
      <AccessibilityIcon id={id} fill={color} />
    )),
    useIconSupplier('aiGeneratedContent', messages, (id, color) => (
      <AIGeneratedContentIcon id={id} fill={color} />
    )),
    useIconSupplier('archive', messages, (id, color) => (
      <ArchiveIcon id={id} fill={color} />
    )),
    useIconSupplier('award', messages, (id, color) => (
      <AwardIcon id={id} fill={color} />
    )),
    useIconSupplier('bank2', messages, (id, color) => (
      <Bank2Icon id={id} fill={color} />
    )),
    useIconSupplier('calendar', messages, (id, color) => (
      <CalendarIcon id={id} fill={color} />
    )),
    useIconSupplier('chatbot', messages, (id, color) => (
      <ChatbotIcon id={id} fill={color} />
    )),
    useIconSupplier('collaboration', messages, (id, color) => (
      <CollaborationIcon id={id} fill={color} />
    )),
    useIconSupplier('communication', messages, (id, color) => (
      <CommunicationIcon id={id} fill={color} />
    )),
    useIconSupplier('competency', messages, (id, color) => (
      <CompetencyIcon id={id} fill={color} />
    )),
    useIconSupplier('digitalSkills', messages, (id, color) => (
      <DigitalSkillsIcon id={id} fill={color} />
    )),
    useIconSupplier('downloadButton', messages, (id, color) => (
      <DownloadButtonIcon id={id} fill={color} />
    )),
    useIconSupplier('eye', messages, (id, color) => (
      <EyeIcon id={id} fill={color} />
    )),
    useIconSupplier('feedback', messages, (id, color) => (
      <FeedbackIcon id={id} fill={color} />
    )),
    useIconSupplier('global', messages, (id, color) => (
      <GlobalIcon id={id} fill={color} />
    )),
    useIconSupplier('handshake', messages, (id, color) => (
      <HandshakeIcon id={id} fill={color} />
    )),
    useIconSupplier('idea', messages, (id, color) => (
      <IdeaIcon id={id} fill={color} />
    )),
    useIconSupplier('insurance', messages, (id, color) => (
      <InsuranceIcon id={id} fill={color} />
    )),
    useIconSupplier('location', messages, (id, color) => (
      <LocationIcon id={id} fill={color} />
    )),
    useIconSupplier('national', messages, (id, color) => (
      <NationalIcon id={id} fill={color} />
    )),
    useIconSupplier('performance', messages, (id, color) => (
      <PerformanceIcon id={id} fill={color} />
    )),
    useIconSupplier('planetEarth', messages, (id, color) => (
      <PlanetEarthIcon id={id} fill={color} />
    )),
    useIconSupplier('professional', messages, (id, color) => (
      <ProfessionalIcon id={id} fill={color} />
    )),
    useIconSupplier('scholar', messages, (id, color) => (
      <ScholarIcon id={id} fill={color} />
    )),
    useIconSupplier('sharePrice', messages, (id, color) => (
      <SharePriceIcon id={id} fill={color} />
    )),
    useIconSupplier('team', messages, (id, color) => (
      <TeamIcon id={id} fill={color} />
    )),
    useIconSupplier('time', messages, (id, color) => (
      <TimeIcon id={id} fill={color} />
    )),
    useIconSupplier('vision', messages, (id, color) => (
      <VisionIcon id={id} fill={color} />
    )),
  ]

  return icons.sort((a, b) => (a.id > b.id ? 1 : -1))
}

export default useIcons
