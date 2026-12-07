import { HttpError } from "../../utils/httpError";
import Settings from "./settings.model";

export async function createSettings(
dto: {
  deliveryCharges?: string;
  radiusInKM?: string;
  homeBaseMinAmount?: string;
  shopBaseMinAmount?: string;
}) {
  const settings = await Settings.create({
    deliveryCharges: dto.deliveryCharges,
    radiusInKM: dto.radiusInKM,
    homeBaseMinAmount: dto.homeBaseMinAmount,
    shopBaseMinAmount: dto.shopBaseMinAmount,
  });
  
  return sanitizeSettings(settings);
}

export async function updateSetting(id: string,
dto: {
  deliveryCharges?: string;
  radiusInKM?: string;
  homeBaseMinAmount?: string;
  shopBaseMinAmount?: string;
}) {
  const settings = await Settings.findById(id);
  if (!settings) throw new HttpError(404, "Settings not found");

  if (dto.deliveryCharges) settings.deliveryCharges = dto.deliveryCharges;
  if (dto.radiusInKM) settings.radiusInKM = dto.radiusInKM;
  if (dto.homeBaseMinAmount) settings.homeBaseMinAmount = dto.homeBaseMinAmount;
  if (dto.shopBaseMinAmount) settings.shopBaseMinAmount = dto.shopBaseMinAmount;

  await settings.save();
  return sanitizeSettings(settings);
}

export async function getAllSettings() {
  let settings = await Settings.find();
  if (!settings || settings.length === 0) throw new HttpError(404, "No Settings found.");
  return settings.map(sanitizeSettings);
}

export async function getSingleSetting(id: string) {
  const settings = await Settings.findById(id);
  if (!settings) throw new HttpError(404, "Setting not found");
  return sanitizeSettings(settings);
}

export async function deleteSetting(id: string) {
  await Settings.findByIdAndDelete(id);
  return true;
}

function sanitizeSettings(setting: any) {
  return {
    id: String(setting._id),
    deliveryCharges: setting.deliveryCharges,
    radiusInKM: setting.radiusInKM,
    homeBaseMinAmount: setting.homeBaseMinAmount,
    shopBaseMinAmount: setting.shopBaseMinAmount,
  };
}
