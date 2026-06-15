import { buildSuccessResponse } from "../../../shared/utils/buildSuccessResponse.js";
import { playerService } from "./player.service.js";

export class PlayerController {
  constructor () {
    this.playerService = new playerService();
  }

  async getPlayers (req, res) { 
    return buildSuccessResponse(res, "Player retrived",  await this.playerService.getPlayersByTeamId(req.params.teamId) );
  } 

  async getPlayers (req, res) {
    
    return buildSuccessResponse(res, "Player retrived",  await this.playerService.getPlayers() );
  } 
  async getPlayerById (req, res) {
    return buildSuccessResponse(res, `Player with ${id} Id retrived `, await this.playerService.getPlayerById(req.params.id) )
  }
}