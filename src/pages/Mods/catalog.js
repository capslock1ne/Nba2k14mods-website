import rosters from "../../components/Roster/data/roster";
import courts from "../../components/Court-file/data/court";
import jerseys from "../../components/Jerseys/data/jerseys";
import shoes from "../../components/Shoes/data/shoes";
import scoreboards from "../../components/Scoreboards/data/scoreboard";
import cyberfaces from "../../components/Cyberface/data/cyberface";

const catalog = {
  rosters: ["/roster", "Rosters", rosters],
  cyberfaces: ["/cyberface", "Cyberfaces", cyberfaces],
  courts: ["/court", "Courts", courts],
  jerseys: ["/jersey", "Jerseys", jerseys],
  shoes: ["/shoes", "Shoes", shoes],
  scoreboards: ["/scoreboard", "Scoreboards", scoreboards],
};

export default catalog;
