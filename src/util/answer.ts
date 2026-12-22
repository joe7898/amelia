import { Country } from "../lib/country";

const countryData: Country[] = require("../data/country_data.json").features;

export const answerCountry = countryData.find((country) => {
  return country.properties.NAME === "Netherlands";
}) as Country;

export const answerName = answerCountry.properties.NAME;
