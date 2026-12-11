import { getProfileData } from "../../actions";
import { UserMenuCardClient } from "./user-menu-card-client";

export const UserMenuCard = async () => {
  let profile;

  try {
    profile = await getProfileData();
  } catch (error) {
    console.error("Error loading profile for menu card:", error);
    // Fallback to empty profile if API fails
    profile = {
      id: 0,
      full_name: null,
      email: null,
      phone_number: "",
      city: null,
      province: null,
      address_text: "",
      postal_code: "",
      unseen_messages_count: 0,
    };
  }

  return <UserMenuCardClient user={profile} />;
};
