import { SocialIcon } from 'react-social-icons'

function ShareIcon({ network }: { network: string }) {
  return (
    <SocialIcon
      network={network}
      bgColor="transparent"
      fgColor="#000000"
      style={{ height: 40, width: 40 }}
    />
  )
}

export default ShareIcon
