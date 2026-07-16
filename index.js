const express = require('express');
const app = express()
const port = 3218;
const musicArtist =[
    {
    Name:"Dusin oyekan",
    songUrl:"https://store.cvaultx.com/wp-content/uploads/music/2026/03/Dunsin_Oyekan_-_Baruch_Hashem_Adonai_CeeNaija.com_.mp3",
    artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXWGxKb36IbSSaFTkMeMKHNUc4EJXL-nMiZmyuFUIuTYqIfVYRCRehcWO5gna5BghWUiZI2ZD6p3-ZFHYDWcwLBmunXWCSXHQgv8yb9Kyfew&s=10"

    },
    {
        Name:"Moses Bliss",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2022/05/Moses_Bliss_-_E_No_Dey_Fall_My_Hand_CeeNaija.com_.mp3",
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-TLZX2vIKFZhprrq-dv2-pqYc3EfNJ5dUZ5TCTEzvbuGHPoszc9BUeeR8N2wWdfrIAIXyshy9F5DF_sVL6Enfrfs1AIYR0jwPGtjB-zS7nQ&s=10"
    },
    {
        name: "Nathaniel Bassey",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2023/03/Nathaniel_Bassey_-_Deserving_CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdYLmyB4i0jUhD0I48wpJU0bvrLhobbZnXKt1ifP5X8jAEbr7yCwDSzTU8Zx8rDqlOt5A8zkTDhLfnoEKev1kWloHaPYXYD-QH5B8CtvhLEA&s=10"
    },
    {
        name: "Mercy Chinwo",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2022/02/Mercy_Chinwo_-_Correct_CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTivDR_lushjeOpC42W-rpnmd0-5XM8Jn55RIfG2Iy9nQn3DdEOSPCsfdRwX6uMFHaauQGs8_UvCcdIvd16theKCbaQ_fmQ5Mw0dgZ3Cnh0&s=10"
    },
    {
        name: "Sinach",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/2019/11/SINACH-WAY-MAKER-CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo8hiquu3fgBjkwM9PX2oslC3gwRBf5GQ_97rp6x_-bgh76TyQ0Q7X9WUmU28H1P9i6Idm_Z8BZUFPi7Q3XR4M0r-btvTaBeNItZ6tNSw8&s=10"
    },
    {
        name:"lawrence oyor",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2024/01/Lawrence_Oyor_-_To_See_You_CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSizEXEGfuDgpr5g63UqmZzgLyMlmZssU-MskRda2qiiSREqEN-w90wO_aFAs0XfRy2dTfVbjAXNjP2hnQHrfuAcRCMBBdYeudpgjM1lfG9qA&s=10"
    },
    {
        name:"Frank Edwards",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2022/05/Frank_Edwards_-_Victorious_CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXIVT1ZTg-s_eaK3EGEeU5DkYc2V5MHiLaF4K6Hkmc1guOU_ZcPWmyjW1hFpzyYpZkollbyikQfzE7WC1bVn5rPb7hC7VSP4brEse6j9VeLQ&s=10"
    },
    {
        name:"Theophilus sunday",
        songUrl:"https://open.spotify.com/track/50nShU4u2162BawAOHjH03?si=b4c55e7d4a8d4d47" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLvJKBxWwr4pVMpiHWmtCTJiMXivqKzV8jeI60IpNrN1ZHyA21SA5-zX230AQwkoOzgtmCTWdfJMyPkmo8MmHv-J16CgKR1a0rJnTwibas&s=10"
    },
    {
        name:"Victoria Orenze",
        songUrl:"https://files.cvaultx.com/wp-content/uploads/music/2022/12/Victoria_Orenze_-_Gratitude_Reflections__CeeNaija.com_.mp3" ,
        artistImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzo0K7GTMs4kTQ8t73J3-GVM31xjttcCaXp6XGrus_2r_Dz13c5_NXWWkQKMNH8z7asVb5UkZr749I9wo8fdUZIByvBHbg0KNGTIcG8R1e&s=10"
    }
]

app.get("/musicArtist",(req,res)=>{
    res.send(musicArtist)
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});