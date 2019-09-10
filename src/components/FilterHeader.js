import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"

const Title = styled.p`
  font-family: 'IBM Plex Sans';
  font-size: 1em;
  text-align: left;
  color: white;
  margin: 0;
`;

const Wrapper = styled.div`
`;

//https://stackoverflow.com/questions/10272605/align-two-inline-blocks-left-and-right-on-same-line
const TabWrapper = styled.section`
  display: flex;
  justify-content: space-around;
`;

const Tab = styled.button`
  width: 100%;
  padding: 1em;
  border: 1px solid white;
  color: white;
  background: transparent;

  :hover {
    color: black;
    background: white;
  }
`;

class Header extends Component {
    render() {
        const { t } = this.props
        return (
          <Wrapper>
            <Title>
              {t("choose")}
            </Title>
            <TabWrapper>
                <Tab>{t("media")}</Tab>
                <Tab>{t("tools")}</Tab>
            </TabWrapper>
          </Wrapper>
        )
    }
}
export default withTranslation()(Header)