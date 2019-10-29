import React, { useState } from "react"
import { useTranslation } from "react-i18next"
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import { useFilterQuery } from "../../hooks/FilterHook"

import { Typography, AppBar, Box, Grid, Tab, Tabs }  from '@material-ui/core';
import Column from "./FilterColumn"
import ToolGrid from "../grid/Grid"

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      <Box>{children}</Box>
    </Typography>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    backgroundColor: "#f3e4e5",
  },
}));

function Filter () {
  const classes = useStyles();
  const [mediaFilter, setMediaFilter] = useState([]);
  const [toolsFilter, setToolsFilter] = useState([]);
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const { t } = useTranslation();
  const data = useFilterQuery();
  return (
    <Box>
      <AppBar position="static">
        <Tabs value={value} variant="fullWidth" onChange={handleChange} textColor="secondary" aria-label="simple tabs example">
          <Tab label={t("media")} {...a11yProps(0)}/>
          <Tab label={t("tools")} {...a11yProps(1)}/>
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}>
        <Box className={classes.root} padding="1em" marginBottom="1em">
          <Grid container justifyAlignment="flex-start" mx="auto">
            {
              getFilterColumns(data, text => { //TODO make in to own functions
                let filterCopy = [...mediaFilter];
                filterCopy.push(text)
                setMediaFilter(filterCopy)
              },
              text => {
                setMediaFilter(mediaFilter.filter(fil => fil !== text))
              })
            }
          </Grid>
        </Box>
        <ToolGrid filter= { mediaFilter }/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box className={classes.root} padding="1em" marginBottom="1em">
          <Grid container justifyAlignment="flex-start" mx="auto">
            {
              getFilterColumns(data, text => { //TODO make in to own functions
                let filterCopy = [...toolsFilter];
                filterCopy.push(text)
                setToolsFilter(filterCopy)
              },
              text => {
                setToolsFilter(toolsFilter.filter(fil => fil !== text))
              })
            }
          </Grid>
        </Box>
        <ToolGrid filter= { toolsFilter }/>
      </TabPanel>
    </Box>
  )
}

function getFilterColumns(data, add, remove) {
  const columns = [];
  
  data.edges.forEach(({node}) => 
    columns.push(<Grid item xs="12" md="4" sm="4"  lg="3">
                    <Column key={ node.title } title={ node.title } items={ node.items } add={ add } remove={ remove }/>
                  </Grid>)
  );

  return columns; 
}

export default Filter;