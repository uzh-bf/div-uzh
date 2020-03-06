import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share"
import React from "react"
import { SocialIcon } from "react-social-icons"

export default function Social() {
  let url = typeof window !== "undefined" ? window.location.href : ""
  return (
    <>
      <EmailShareButton url={url}>
        {shareIcon("email")}
      </EmailShareButton>

      <FacebookShareButton url={url}>
        {shareIcon("facebook")}
      </FacebookShareButton>

      <LinkedinShareButton url={url}>
        {shareIcon("linkedin")}
      </LinkedinShareButton>

      <TwitterShareButton url={url}>
        {shareIcon("twitter")}
      </TwitterShareButton>

      <WhatsappShareButton url={url}>
        {shareIcon("whatsapp")}
      </WhatsappShareButton>
    </>
  )

  function shareIcon(network) {
    return <SocialIcon network={network} bgColor={"transparent"} fgColor={"#000000"} style={{ height: 40, width: 40 }}/>
  }
}

