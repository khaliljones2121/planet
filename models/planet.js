import mongoose from 'mongoose';

const planetSchema = new mongoose.Schema({
    name: { type: String, required: true },
    distanceFromSun: { type: Number }, // in millions of km
    hasRings: { type: Boolean, default: false },
    isHabitable: { type: Boolean, default: false },
    description: { type: String }
});

// from our schema we want to create our planet model
const Planet = mongoose.model('Planet', planetSchema);

export default Planet;