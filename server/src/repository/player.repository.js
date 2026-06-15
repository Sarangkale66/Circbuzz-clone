import Player from "../model/player.model.js"

export class PlayerRepo {
  async findAll () { 
    return Player.find({ isDeleted: false });
  }
  async findById (id) { 
    return Player.findOne({ _id: id, isDeleted: false });
  }
}