import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"

import LanguageSwitcher from "./util/LanguageSwitcher"

const Title = styled.h1`
  margin-bottom:0.25em;
  font-size: 2em;
  text-align: left;
  color: white;
`;

const Subtitle = styled.p`
  margin-top:0em;
  font-family: 'IBM Plex Sans';
  font-size: 1em;
  text-align: left top;
  color: white;
`;

//https://stackoverflow.com/questions/10272605/align-two-inline-blocks-left-and-right-on-same-line
const TagLanguageWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Tag = styled.button`
  padding: 0.4em;
  border: 1px solid white;
  border-radius: 3px;
  color: white;
  background: transparent;
`;

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
class Header extends Component {
    render() {
        const { t } = this.props
        return (
          <div>
            <TagLanguageWrapper>
              <Tag>
                {t("toolbox")}
              </Tag>
              <LanguageSwitcher/>
            </TagLanguageWrapper>
            <Title>
              {t("title")}
            </Title>
            <Subtitle>
              {t("subtitle")}
            </Subtitle>
          </div>
        )
    }
}
export default withTranslation()(Header)