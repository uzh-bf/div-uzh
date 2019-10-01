import React, { useState } from "react"
import { useTranslation } from "react-i18next"
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import { useFilterQuery } from "../../hooks/FilterHook"

import AppBar from '@material-ui/core/AppBar';
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import Column from "./FilterColumn"
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Grid from "../grid/Grid"

// TODO rework a little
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
  const [filters, setFilters] = useState([]);
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const { t } = useTranslation();
  const data = useFilterQuery();
  return (
    <div>
      <br/>
      <AppBar position="static">
        <Tabs value={value} variant="fullWidth" onChange={handleChange} textColor="secondary" aria-label="simple tabs example">
          <Tab label={t("media")} {...a11yProps(0)}/>
          <Tab label={t("tools")} {...a11yProps(1)}/>
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}>
        <Box display="flex" className={classes.root} padding="1em">{
          getFilterColumns(data, text => { //TODO make in to own functions
            let filtersCopy = [...filters];
            filtersCopy.push(text)
            setFilters(filtersCopy)
          },
          text => {
            setFilters(filters.filter(fil => fil !== text))
          })
        }</Box>
        <br/>
        <Grid filter= { filters }/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box className={classes.root} padding="1em">WORK IN PROGRESS</Box>
      </TabPanel>
    </div>
  )
}

function getFilterColumns(data, add, remove) {
  const columns = [];
  
  data.edges.forEach(({node}) => 
    columns.push(<Column key={ node.title } title={ node.title } items={ node.items } add={ add } remove={ remove }/>)
  );

  return columns; 
}

export default Filter;