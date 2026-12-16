import { useUser } from "../context/UserContext";

function useUserProfile() {
    const {
        userName,
        setUserName,
        bio,
        setBio,
        avatar,
        setAvatar
    } = useUser();

    function updateName(newName) {
        setUserName(newName);
    }

    function updateBio(newBio) {
        setBio(newBio);
    }

    function removeAvatar() {
        setAvatar(null);
    }

    return {
        userName,
        bio,
        updateBio,
        avatar,
        updateName,
        setAvatar,
        removeAvatar
    }
}

export default useUserProfile;