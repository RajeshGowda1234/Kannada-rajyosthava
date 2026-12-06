import fs from 'fs';
import path from 'path';

const root = path.resolve('src');

/** Exact old URL -> verified Wikimedia file */
const map = {
  // Poets
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Pampa.jpg/400px-Pampa.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/0/0f/Adikavi_Pampa.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Ranna.jpg/400px-Ranna.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Handwriting_%2810th_century%29_of_Kannada_poet_Ranna_at_Shravanabelagola.jpg/960px-Handwriting_%2810th_century%29_of_Kannada_poet_Ranna_at_Shravanabelagola.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Ponna_poet_Kannada.jpg/400px-Ponna_poet_Kannada.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Halmidi_oldKannada_inscription_mounted.JPG/960px-Halmidi_oldKannada_inscription_mounted.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Basavanna.jpg/400px-Basavanna.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/2/2e/Basava_Gaint_Statue_108_feet%2C_Basava_Kalyana.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Akka_Mahadevi.jpg/400px-Akka_Mahadevi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/4/48/%E0%B2%85%E0%B2%95%E0%B3%8D%E0%B2%95_%E0%B2%AE%E0%B2%B9%E0%B2%BE%E0%B2%A6%E0%B3%87%E0%B2%B5%E0%B2%BF.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Allama_Prabhu.jpg/400px-Allama_Prabhu.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Kedaresvara_Temple_at_Balligavi_Shivamogga.jpg/960px-Kedaresvara_Temple_at_Balligavi_Shivamogga.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Kuvempu.jpg/400px-Kuvempu.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/b/be/Kuvempu.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/D.R._Bendre.jpg/400px-D.R._Bendre.jpg':
    'https://upload.wikimedia.org/wikipedia/en/5/50/DRBendre.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/KS_Narasimhaswamy.jpg/400px-KS_Narasimhaswamy.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/K_S_Narasimha_Swamy_photo_of_portrait_from_his_home_.jpeg/960px-K_S_Narasimha_Swamy_photo_of_portrait_from_his_home_.jpeg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Gopalakrishna_Adiga.jpg/400px-Gopalakrishna_Adiga.jpg':
    'https://upload.wikimedia.org/wikipedia/kn/6/6c/Gka.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Shivaram_Karanth.jpg/400px-Shivaram_Karanth.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/0/00/%E0%B2%B6%E0%B2%BF%E0%B2%B5%E0%B2%B0%E0%B2%BE%E0%B2%AE_%E0%B2%95%E0%B2%BE%E0%B2%B0%E0%B2%82%E0%B2%A4.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Siddalingaiah.jpg/400px-Siddalingaiah.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/3/3e/Dr._Siddalingaiah.jpg',

  // Personalities
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Sir_M_Visvesvaraya.jpg/400px-Sir_M_Visvesvaraya.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/4/44/Vishveshvarayya_in_his_30%27s.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Dr_Rajkumar.jpg/400px-Dr_Rajkumar.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/3/3f/Rajkumar_2009_stamp_of_India_%28cropped%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bhimsen_Joshi.jpg/400px-Bhimsen_Joshi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/b/b8/Bhimsen_Joshi.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Anil_Kumble.jpg/400px-Anil_Kumble.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/d/de/Anil_Kumble_%281%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Rahul_Dravid.jpg/400px-Rahul_Dravid.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/1/17/Rahul_Dravid_in_2024.jpg',

  // Heritage + districts sharing the same broken file
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Vittala_temple_Hampi.jpg/1280px-Vittala_temple_Hampi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg/1280px-Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Vittala_temple_Hampi.jpg/960px-Vittala_temple_Hampi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg/960px-Iconic_Stone_Chariot_%40_Vittala_Temple%2C_Hampi%2C_Karnataka.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Badami_cave_temples.jpg/1280px-Badami_cave_temples.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Cave_Temple_3%2C_Badami.JPG/1280px-Cave_Temple_3%2C_Badami.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Badami_cave_temples.jpg/960px-Badami_cave_temples.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Cave_Temple_3%2C_Badami.JPG/960px-Cave_Temple_3%2C_Badami.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Durga_temple_Aihole.jpg/1280px-Durga_temple_Aihole.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/8th_century_Durga_temple_exterior_view%2C_Aihole_Hindu_temples_and_monuments_3.jpg/1280px-8th_century_Durga_temple_exterior_view%2C_Aihole_Hindu_temples_and_monuments_3.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Virupaksha_temple_Pattadakal.jpg/1280px-Virupaksha_temple_Pattadakal.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Pattadakal_000.JPG/1280px-Pattadakal_000.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Chennakeshava_temple_Belur.jpg/1280px-Chennakeshava_temple_Belur.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg/1280px-The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Chennakeshava_temple_Belur.jpg/960px-Chennakeshava_temple_Belur.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg/960px-The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_Halebidu.jpg/1280px-Hoysaleshwara_temple_Halebidu.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_in_Monsoon.JPG/1280px-Hoysaleshwara_temple_in_Monsoon.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_Halebidu.jpg/960px-Hoysaleshwara_temple_Halebidu.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_in_Monsoon.JPG/960px-Hoysaleshwara_temple_in_Monsoon.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mysore_Palace_illuminated.jpg/1280px-Mysore_Palace_illuminated.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mysore_Palace_illuminated.jpg/960px-Mysore_Palace_illuminated.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Illuminated_Mysore_palace_at_night.JPG/960px-Illuminated_Mysore_palace_at_night.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Gol_Gumbaz_Bijapur.jpg/1280px-Gol_Gumbaz_Bijapur.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg/1280px-Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Gol_Gumbaz_Bijapur.jpg/960px-Gol_Gumbaz_Bijapur.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg/960px-Gol_Gumbaz_-4%2C_Bijapur%2C_Karnataka.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Daria_Daulat_Bagh_Srirangapatna.jpg/1280px-Daria_Daulat_Bagh_Srirangapatna.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Daria_Daulat_Bagh%2C_Srirangapatnam%2C_Mandya%2C_Karnataka.JPG/1280px-Daria_Daulat_Bagh%2C_Srirangapatnam%2C_Mandya%2C_Karnataka.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Gommateshvara_Statue_Shravanabelagola.jpg/800px-Gommateshvara_Statue_Shravanabelagola.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Shravanabelagola_-_Gommateshwara_Statue_1.jpg/960px-Shravanabelagola_-_Gommateshwara_Statue_1.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Bidar_Fort.jpg/1280px-Bidar_Fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Gumbaz_Darwaza_of_the_Bidar_fort_%28cropped%29.jpg/1280px-Gumbaz_Darwaza_of_the_Bidar_fort_%28cropped%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Chitradurga_Fort.jpg/1280px-Chitradurga_Fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/1_of_7_concentric_walled_layers_of_Chitradurga_fort.jpg/1280px-1_of_7_concentric_walled_layers_of_Chitradurga_fort.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Kesava_Temple_Somanathapura.jpg/1280px-Kesava_Temple_Somanathapura.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg/1280px-Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Kesava_Temple_Somanathapura.jpg/960px-Kesava_Temple_Somanathapura.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg/960px-Front_View_of_Chennakesava_Temple%2C_Somanathapura.jpg',

  // Districts with their own files
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Hampi_virupaksha_temple.jpg/1280px-Hampi_virupaksha_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Belgaum_Fort.jpg/1280px-Belgaum_Fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/b/be/Belgaum_Fort.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Savandurga_Hill.jpg/1280px-Savandurga_Hill.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Savandurga_Hill_02.jpg/1280px-Savandurga_Hill_02.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Vidhana_Soudha_Bangalore.jpg/1280px-Vidhana_Soudha_Bangalore.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Lighting_of_Vidhana_Soudha.jpg/1280px-Lighting_of_Vidhana_Soudha.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Bandipur_National_Park.jpg/1280px-Bandipur_National_Park.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Bandipur_National_Park.jpg/1280px-Bandipur_National_Park.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Nandi_Hills_view.jpg/1280px-Nandi_Hills_view.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg/1280px-Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Mullayanagiri.jpg/1280px-Mullayanagiri.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Mullayanagiri_peak.jpg/1280px-Mullayanagiri_peak.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Panambur_Beach_Mangalore.jpg/1280px-Panambur_Beach_Mangalore.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/2/23/Panambur_Beach_Mangalore.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Harihar_temple.jpg/800px-Harihar_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Harihareshwara_temple_at_Harihar.JPG/960px-Harihareshwara_temple_at_Harihar.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Karnataka_University_Dharwad.jpg/1280px-Karnataka_University_Dharwad.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Karnataka-University-Library-Dharwad.jpg/1280px-Karnataka-University-Library-Dharwad.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Trikuteshwara_temple_Gadag.jpg/1280px-Trikuteshwara_temple_Gadag.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/f/fa/Veera_Narayana_Temple%2C_Gadag.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Gudnapur.jpg/800px-Gudnapur.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Kirthimukha_sculpture_in_Siddhesvara_Temple_at_Haveri.jpg/960px-Kirthimukha_sculpture_in_Siddhesvara_Temple_at_Haveri.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Gulbarga_fort.jpg/1280px-Gulbarga_fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Gulbarga_Fort..jpg/1280px-Gulbarga_Fort..jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Abbey_Falls_Coorg.jpg/1280px-Abbey_Falls_Coorg.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Abbey_Falls_New.jpg/1280px-Abbey_Falls_New.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/KGF_mines.jpg/1280px-KGF_mines.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/e/e0/Kolar_Gold_Fields_-_1913.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Koppal_fort.jpg/800px-Koppal_fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Koppal_Fort.jpg/960px-Koppal_Fort.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/KRS_Dam_Brindavan_Gardens.jpg/1280px-KRS_Dam_Brindavan_Gardens.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Krishna_raja_sagara_dam.JPG/1280px-Krishna_raja_sagara_dam.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Raichur_Fort.jpg/1280px-Raichur_Fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Raichur_Fort_1.jpg/1280px-Raichur_Fort_1.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Ramadevara_Betta.jpg/1280px-Ramadevara_Betta.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Ramanagara_.jpg/1280px-Ramanagara_.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Jog_Falls_Karnataka.jpg/1280px-Jog_Falls_Karnataka.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/1280px-Jog_Falls_05092016.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Madhugiri_Fort.jpg/1280px-Madhugiri_Fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Madhugiri_Fort_1.JPG/1280px-Madhugiri_Fort_1.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Udupi_Krishna_Temple.jpg/1280px-Udupi_Krishna_Temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Udupi_Sri_Krishna_Matha_Temple.jpg/1280px-Udupi_Sri_Krishna_Matha_Temple.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Murudeshwara_temple.jpg/1280px-Murudeshwara_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Yadgir_fort.jpg/800px-Yadgir_fort.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Yadgir_town_view_from_fort.jpg/960px-Yadgir_town_view_from_fort.jpg',

  // Culture places and folk arts
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Om_Beach_Gokarna.jpg/1280px-Om_Beach_Gokarna.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Om_Beach_Gokarna_%28259788351%29.jpeg/1280px-Om_Beach_Gokarna_%28259788351%29.jpeg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Dandeli_River.jpg/1280px-Dandeli_River.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/5/53/Dandeli_1.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Kabini_backwaters.jpg/1280px-Kabini_backwaters.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Kabani_River.jpg/1280px-Kabani_River.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Yakshagana_Karnataka.jpg/1280px-Yakshagana_Karnataka.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Yakshagana_prepping.jpg/1280px-Yakshagana_prepping.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Dollu_Kunitha.jpg/1280px-Dollu_Kunitha.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Dollu-kunitha.jpg/1280px-Dollu-kunitha.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Mysore_Dasara_procession.jpg/1280px-Mysore_Dasara_procession.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mysore_Dasara_procession.jpg/1280px-Mysore_Dasara_procession.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Bhoota_Kola_Karnataka.jpg/1280px-Bhoota_Kola_Karnataka.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/BhutaKolaPandal.jpg/1280px-BhutaKolaPandal.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/v/v8/Veeragase_Karnataka.jpg/800px-Veeragase_Karnataka.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/0/0c/Viragase_02.jpg',

  // Literature (single-quoted, same broken poet files plus extras)
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Masti_Venkatesha_Iyengar.jpg/400px-Masti_Venkatesha_Iyengar.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/9/91/Masti_Venkatesh_Iyengar.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/VK_Gokak.jpg/400px-VK_Gokak.jpg':
    'https://upload.wikimedia.org/wikipedia/kn/9/9c/Gokak.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/UR_Ananthamurthy.jpg/400px-UR_Ananthamurthy.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/U_R_Ananthamurthy_Z1_%28cropped%29.JPG/960px-U_R_Ananthamurthy_Z1_%28cropped%29.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Girish_Karnad.jpg/400px-Girish_Karnad.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Girish_Karnad_Screening_Cornell_%28cropped%29.JPG/960px-Girish_Karnad_Screening_Cornell_%28cropped%29.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Chandrashekhar_Kambar.jpg/400px-Chandrashekhar_Kambar.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Chandrashekhara_Kambara.jpg/960px-Chandrashekhara_Kambara.jpg',

  // Famous places
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Jog_Falls_-_India.jpg/1280px-Jog_Falls_-_India.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/1280px-Jog_Falls_05092016.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Jog_Falls_-_India.jpg/800px-Jog_Falls_-_India.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/960px-Jog_Falls_05092016.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Madikeri_Coorg.jpg/1280px-Madikeri_Coorg.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/1280px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Madikeri_Coorg.jpg/800px-Madikeri_Coorg.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Gokarna_Om_Beach.jpg/1280px-Gokarna_Om_Beach.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Om_Beach_Gokarna_%28259788351%29.jpeg/1280px-Om_Beach_Gokarna_%28259788351%29.jpeg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Murudeshwara_temple.jpg/1280px-Murudeshwara_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Murudeshwara_temple.jpg/800px-Murudeshwara_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Shiva_Statue_Murdeshwara_Temple.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Nandi_Hills.jpg/1280px-Nandi_Hills.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/1/1c/Nandi_Hills.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Nandi_Hills.jpg/800px-Nandi_Hills.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg/960px-Sun_rising_over_a_blanket_of_clouds%2C_Nandi_Hills%2C_Karnataka_%28edit%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Chikmagalur_Coffee.jpg/1280px-Chikmagalur_Coffee.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Mullayanagiri_peak.jpg/1280px-Mullayanagiri_peak.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Dandeli_River_Rafting.jpg/800px-Dandeli_River_Rafting.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/5/53/Dandeli_1.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kabini_River_Lodge.jpg/800px-Kabini_River_Lodge.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Kabani_River.jpg/960px-Kabani_River.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Agumbe_sunset.jpg/1280px-Agumbe_sunset.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/2/26/Agumbe.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kudremukh_trek.jpg/1280px-Kudremukh_trek.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Kudremukh.jpg/1280px-Kudremukh.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Sakleshpur_Coffee_Estate.jpg/800px-Sakleshpur_Coffee_Estate.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Hampi_virupaksha_temple.jpg/1280px-Hampi_virupaksha_temple.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg',

  // Gallery festivals, dances, food, flag, temples
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Sri_Krishna_Temple%2C_Udupi.jpg/800px-Sri_Krishna_Temple%2C_Udupi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Udupi_Sri_Krishna_Matha_Temple.jpg/960px-Udupi_Sri_Krishna_Matha_Temple.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Mysore_Dasara_Jamboo_Savari.jpg/800px-Mysore_Dasara_Jamboo_Savari.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mysore_Dasara_procession.jpg/960px-Mysore_Dasara_procession.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Flag_of_Karnataka.svg/800px-Flag_of_Karnataka.svg.png':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Flag_of_the_Kannada_people.svg/960px-Flag_of_the_Kannada_people.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Ugadi_Pachadi.jpg/800px-Ugadi_Pachadi.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg/960px-A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Yakshagana_performance.jpg/800px-Yakshagana_performance.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Yakshagana_prepping.jpg/960px-Yakshagana_prepping.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Dollu_Kunitha_dance.jpg/800px-Dollu_Kunitha_dance.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Dollu-kunitha.jpg/960px-Dollu-kunitha.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Bisi_bele_bath.jpg/800px-Bisi_bele_bath.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Bisi_Bele_Bath_%28Bisibelebath%29.JPG/960px-Bisi_Bele_Bath_%28Bisibelebath%29.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Mysore_pak.jpg/800px-Mysore_pak.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Mysore_pak.jpg/960px-Mysore_pak.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Ragi_mudde_Karnataka.jpg/800px-Ragi_mudde_Karnataka.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/RAGI_MUDDE.JPG/960px-RAGI_MUDDE.JPG',

  // Kannada language
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Halmidi_Inscription.jpg/600px-Halmidi_Inscription.jpg':
    'https://upload.wikimedia.org/wikipedia/commons/a/a5/Halmidi_inscription4.png',
};

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else if (/\.(js|jsx)$/.test(name)) out.push(full);
  }
  return out;
}

let changedFiles = 0;
let replacements = 0;
const missed = new Set(Object.keys(map));

for (const file of walk(root)) {
  let text = fs.readFileSync(file, 'utf8');
  let next = text;
  for (const [from, to] of Object.entries(map)) {
    if (next.includes(from)) {
      const count = next.split(from).length - 1;
      next = next.split(from).join(to);
      replacements += count;
      missed.delete(from);
    }
  }
  if (next !== text) {
    fs.writeFileSync(file, next);
    changedFiles += 1;
    console.log('updated', path.relative(root, file));
  }
}

console.log('files', changedFiles, 'replacements', replacements, 'unused keys', missed.size);
for (const key of missed) console.log('UNUSED', key);
