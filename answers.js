// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'W5_9_8',
    hashes: [
      'ae0ec2e8e5dab01e10c55e49bb411db3dda14f27fff9885d7c7e67c306ee13de',
      '09891f7ead99282ef378b8e0998ac240aca4c8bf31f0c12fa2edf470927eb29c',
    ],
  },
  {
    code: 'W8_2_3_9',
    hashes: [
      '0f04e02ff9c555767ff8978b70f02a11e461b2419c16a113644c756c470e018f',
    ],
  },
  {
    code: 'W9_10',
    hashes: [
      'e7c4aab390806106f4ed64e27682144a544e71f88fe03dc6b880f39c1f0d023b',
    ],
  },
  {
    code: 'W4_2_3_5',
    hashes: [
      '5bda42eda27563b0d6893bc4e22981351f0684b36f1450826eba23acb313c078',
    ],
  },
  {
    code: 'W7_8_7',
    uppercaseFirstWord: true,
    hashes: [
      '517eedf06ba95ef462940c27d299a56f39fea5574d3566a440d4ff23b26b4ca1',
    ],
  },
  {
    code: 'W3_7_6_8',
    hashes: [
      '71734227edb6170ebff21bd07ed1090363080d35140f9ccb7ff4332fde68764e',
    ],
  },
  {
    code: 'U3_9',
    hashes: [
      '248cac94bad394c0840c5b6e48fafa26b3756c4fbaa11ddbc00d97838e4caae0',
    ],
  },
  {
    code: 'U5_7_2_9',
    hashes: [
      '29f290277a95a7bfff52dd2018a0d8bc2effbaf686292bc7033b1e46b2c530ff',
    ],
  },
  {
    code: 'U6_8',
    hashes: [
      '97f1629671b7abf687f48e9d75c2d1962e82dc4bcb8bd01927ab10a700bdf7d3',
    ],
  },
  {
    code: 'U5_6',
    hashes: [
      'd07f2de9527a2d23eb3ee9b0586ab4fc456365279b0bbcf885f985c4ae66130f',
    ],
  },
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
      '9952eb70942e2e5b4b0acccc0ee603d37f3a280d21395242975af0578e3815ff',
      '858886c01ac6d5f14ec60118eef77ab72a4714851a7fe88efa1ef63699047fa2',
    ],
  },
  {
    code: 'B8_5',
    hashes: [
      '2125b502aeb613ea6a92ec1f074a09383febf88d57c9b55a11a2beb20a17cc28',
    ],
  },
  {
    code: 'B9_8',
    hashes: [
      '76dd2766ddf35bfa2a45cf6040dfcea7910d896c1efe2dcdcefffe988dbbeea6',
    ],
  },
  {
    code: 'B5_7',
    hashes: [
      '707381242971226759d59b063e1950358c66490d1a1463b186a4b805e1bfb724',
    ],
  },
  {
    code: 'B11_5',
    hashes: [
      '50a74dc004081dcc339d266e6e961d0c4060d5cf08d78dd0aca249c0f9f3be13',
    ],
  },
  {
    code: 'B5_7b',
    hashes: [
      'a27985dc7a8096d42c56681441fdbd41ecddcb941a28e0d5194578ae77092079',
    ],
  },
  {
    code: 'B8_2_5',
    hashes: [
      '0a34849db32ecd1da4eed749d13b5459c4f7189cee05f9ac79efb2d01822faac',
    ],
  },
  {
    code: 'B8_5_2_3_4',
    hashes: [
      '44b093026aa053dc94bf723fa596112b72c3c7c45d67029eb23038b8a59999fc',
    ],
  },
  {
    code: 'B6_2_3_5',
    hashes: [
      'e4eb787a9501881e4a41c3066cff78e6da000bc9c5143f7547aef013677bb64e',
    ],
  },
  {
    code: 'B10_4',
    hashes: [
      '7fc3585102a55c99c8d92c32bc90163c0e93f7ffb233ba9c78e12c9ca8cc8fc4',
    ],
  },
  {
    code: 'B9_11',
    hashes: [
      '3a5b8bc11d7190ee264ea822ec359678a65591b97acf448acbbaf68b521b78e7',
    ],
  },
  {
    code: 'B5_3_9',
    hashes: [
      '29b6f23cf9e511e8c5c7b7ae528bcba50c2ab00ffedca0c831d4168aa72b8923',
    ],
  },
  {
    code: 'R7_12',
    hashes: [
      '1e3c791670c335b8e7d040d2932838855b79e907b35e1592e5002a166b87a08a',
    ],
  },
  {
    code: 'R8_6_10',
    hashes: [
      '8a5a085c83b107684c03c338aa621b86e19aa206a6235e5d389059821f162357',
    ],
  },
  {
    code: 'R8_5_2_8',
    hashes: [
      'd9546157116cbb063aa8b363d227392617cb944d70d1960d4c6c11b666623d0b',
    ],
  },
  {
    code: 'R7_3_7',
    hashes: [
      'e9b431a58e82c81a26907223ffde02f7a971c55f8da91055abed647881c9bd0b',
    ],
  },
  {
    code: 'R11_6',
    hashes: [
      'c1e4817b171417d2563711ecf9d3a8a390886e27076d7e5e4595f8b7fb6a5e6c',
    ],
  },
  {
    code: 'G9_6',
    hashes: [
      '60376cdefe8a432ce0dc5b25dff93bc8e0a85b7a975dfd023c36935c110febec',
      '946f2f9faf1baa01728e831b3ad9e3cd416ff31bb1079775162106356a6d4685',
    ],
  },
  {
    code: 'G6_10',
    hashes: [
      '8bb274aab3388d43e51e06a2b63f15c8fde347c4d3340f9504f5f946e74500af',
      '7682476ecf1420cedde735ede506cac8a3a21a8d24054cefb6ec7624103b5dae',
    ],
  },
  {
    code: 'G9_8',
    hashes: [
      '87329d869f715a2aea21e8a5e06fa69effa2077d46651fe216685b44887caa78',
    ],
  },
  {
    code: 'G7_7',
    hashes: [
      '91701b2d6c4463748186c615b68adb3f00faf754c9dd9dec6f5e7e2e1e5235e4',
    ],
  },
  {
    code: 'G3_5_4',
    hashes: [
      'd43bfc8b5f61cca4a3f089b6084c87a76c38b8e418fc86251f685d354878f098',
    ],
  },
  {
    code: 'G3_10_8_4',
    hashes: [
      'd5174930b29447df3c18453fef07511f0820c6146fe7d2701b50e83ac78ddda6',
    ],
  },
  {
    code: 'Z6_4',
    hashes: [
      '615a873a831044c65c65813e69ebeeced334c7eb6432f88b4f5b8d24054caff4',
      '1e46932360b79499aff3d0b8702639c4097816ac62156bbe23e3a26692821372',
    ],
  },
  {
    code: 'Z7_11',
    hashes: [
      '8ece7cfe70d70aa552617571696ba08d783d0877d3f0be07d5430396f64de0d2',
    ],
  },
  {
    code: 'Z10_6',
    hashes: [
      '0525c72b90445cf939cfd37ac1217a950d51e8f05df75fa723c0396646828e63',
    ],
  },
  {
    code: 'Z8_3_8',
    hashes: [
      '4e37672a91ca17fca9f3705fd3a0e7ea470921611e5254ac7cbdae17e0eff733',
    ],
  },
  {
    code: 'Z6_5_2_4',
    hashes: [
      'f6717db6fcbac05cdb095c4a12793a446f73a1f12de03eaca43393e646a9876f',
    ],
  },
  {
    code: 'Z5_1_4_8_6',
    hashes: [
      '65ec27dc7006e1e21eab34f8ef39068e055122361ae4c9ff4a084bdaba296660',
    ],
  },
  {
    code: 'Z4_3_10',
    hashes: [
      'b8d4ee76599876c84f37064e79f58a642451709fd67a01fe6f3c078846c165d2',
    ],
  },
  {
    code: 'Z4_5_2_6',
    hashes: [
      '4504345f33b64874b4385ea17adab5fc4286398e1d1a0d9cb4f31796433aca77',
    ],
  },
  {
    code: 'Z9_7_3',
    hashes: [
      '72f1ac214cae90a1adb0f25224351294648254327e08d6e3a4c23f48da39d655',
    ],
  },
  {
    code: 'Z6_3_6',
    hashes: [
      'c5578b40791fc4f7a41a6fb685e4b131c99cd21d9ffff8d4a7d3ca20afadd03c',
    ],
  },
  {
    code: 'Z6_4_4',
    hashes: [
      '25c83df120318e98cb7d20e36b3141088a95a34a13d111fde3275d57cb6a00a2',
    ],
  },
  {
    code: 'A3_6_6',
    hashes: [
      'c194644eff1785dff9aea0d815b6c521f97c03a0a9bf3209ae4273150bee534e',
    ],
  },
  {
    code: 'A4_8',
    hashes: [
      '1ccd263a59c7acce8e0d401af5f4b7be382222d974de7a312679c7da810a79f5',
    ],
  },
  {
    code: 'L4_2_5',
    hashes: [
      '016b573e0d522480abab2d7889364d982cab43c3ae9c692eabbbd41165015fa3',
    ],
  },
];
