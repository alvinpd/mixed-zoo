// The ?preview=long-ago link: a ready-made zoo with Level 2 about to open, kept apart from the
// player's own save. STARTER_SAVE was written by the game's Save.serialize, and
// scripts/previewtests.luau checks that the game still loads it.
export const PREVIEW_KEYS = {
  save: 'mixed-zoo.preview.long-ago',
  backup: 'mixed-zoo.preview.long-ago.unreadable',
  old: 'mixed-zoo.preview.long-ago.before-update',
};

export const isPreview = (search) => new URLSearchParams(search).get('preview') === 'long-ago';

export const STARTER_SAVE = 'MZ3|c=2000|m=0|t=1|n=43|j=1|g=00|r=4|f=0|b=giraffe:5,tortoise:5,lion:5,buffalo:5,sheep:5,hedgehog:5,horse:5,bull:5,mouse:5,deer:5,chicken:5,turkey:5,eagle:5,zebra:5,butterfly:5,owl:5,fly:5,worm:5,porcupine:5,crow:5,seal:5,fish:5,whale:5,shark:5,duck:5,beaver:5,albatross:5,alligator:5,monkey:5,spider:5,elephant:5,frog:5,bear:5,cat:5,iguana:5,parrot:5,snake:5,anteater:5,bat:5,lizard:5,meerkat:5,emu:5,flamingo:5,swordfish:5,snow_leopard:5,goat:5,chipmunk:5,bee:5,turtle:5,raccoon:5,polar_bear:5,lobster:5,shrimp:5,firefly:5,yak:5,dog:5,wolf:5|d=galapagos_tortoise,sea_lion,bighorn_sheep,pufferfish,whale_shark,platypus,seahorse,catfish,elephant_seal,bullfrog,spider_monkey,bearcat,mouse_deer,peacock,chameleon,bald_eagle,poison_dart_frog,okapi,pangolin,moth,mosquito,alligator_gar,mexican_mole_lizard,tiger,komodo_dragon,tarsier,lionfish,raven,otter,stork,bull_shark,narwhal,mountain_goat,rooster,weasel,wasp,armadillo,beluga_whale,lynx,boxing_shrimp,anglerfish,musk_ox,dingo|a=0000000000000000000000000000000000000000000|l=112|p=fffff00200002000020000200fffff00200002000020000200fffff002000020000200|h=l8c:galapagos_tortoise,w6c:sea_lion,l4c:bighorn_sheep,w2c:pufferfish,wbc:whale_shark,wdc:platypus,wfc:seahorse,whc:catfish,wjc:elephant_seal,w89:bullfrog,j69:spider_monkey,j49:bearcat,j29:mouse_deer,lb9:peacock,jd9:chameleon,lf9:bald_eagle,jh9:poison_dart_frog,jj9:okapi,j87:pangolin,l67:moth,w47:mosquito,w27:alligator_gar,lb7:mexican_mole_lizard,jd7:tiger,lf7:komodo_dragon,jh7:tarsier,wj7:lionfish,l84:raven,w64:otter,l44:stork,w24:bull_shark,wb4:narwhal,ld4:mountain_goat,lf4:rooster,lh4:weasel,lj4:wasp,l82:armadillo,w62:beluga_whale,l42:lynx,w22:boxing_shrimp,wb2:anglerfish,ld2:musk_ox,lf2:dingo|u=|o=|e=tree:1e,tree:3e,tree:5e,tree:7e,tree:9e,tree:be,tree:de,tree:fe,tree:he,tree:je|w=|mc=seahorse:3,tiger:3,musk_ox:3,dingo:3|k=552316';
