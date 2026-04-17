class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

        this.smileX = this.bodyX;
        this.smileY = this.bodyY + 20;

        this.leftArmX = this.bodyX - 80;
        this.leftArmY = this.bodyY + 50;

        this.rightArmX = this.bodyX + 80;
        this.rightArmY = this.bodyY + 50;

        this.leftLegX = this.bodyX - 60;
        this.leftLegY = this.bodyY + 125;

        this.rightLegX = this.bodyX + 60;
        this.rightLegY = this.bodyY + 125;

        this.leftEarX = this.bodyX - 70;
        this.leftEarY = this.bodyX - 5;

        this.rightEarX = this.bodyX + 70;
        this.rightEarY = this.bodyX - 5;

        this.eyeX = this.bodyX;
        this.eyeY = this.bodyY - 50;

        this.counter = 0;
        this.smileType = 'Smile';
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.

        //create main body
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        // create two types of smiles
        my.sprite.smile = this.add.sprite(this.smileX, this.smileY, "monsterParts", "mouthA.png");
        my.sprite.fangs = this.add.sprite(this.smileX, this.smileY, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.fangs.visible = false;

        //create two arms
        my.sprite.leftArm = this.add.sprite(this.leftArmX, this.leftArmY, "monsterParts", "arm_redB.png");
        my.sprite.leftArm.flipX = true;
        my.sprite.rightArm = this.add.sprite(this.rightArmX, this.rightArmY, "monsterParts", "arm_redB.png");

        //create two legs
        my.sprite.leftLeg = this.add.sprite(this.leftLegX, this.leftLegY, "monsterParts", "leg_yellowD.png");
        my.sprite.leftLeg.flipX = true;
        my.sprite.rightLeg = this.add.sprite(this.rightLegX, this.rightLegY, "monsterParts", "leg_yellowD.png");

        //create eye
        my.sprite.eye = this.add.sprite(this.eyeX, this.eyeY, "monsterParts", "eye_cute_light.png");

        //create ear
        my.sprite.leftEar = this.add.sprite(this.leftEarX, this.leftEarY, "monsterParts", "detail_white_ear.png");
        my.sprite.leftEar.flipX = true;
        my.sprite.rightEar = this.add.sprite(this.rightEarX, this.rightEarY, "monsterParts", "detail_white_ear.png");
        
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        //Event Input: regular smile
       this.input.keyboard.on('keydown-S', () => {
            this.smileType = "Smile";
            my.sprite.fangs.visible = false;
            my.sprite.smile.visible = true;
        });

        //Event Input: fangs
        this.input.keyboard.on('keydown-F', () => {
            this.smileType = "Fangs";
            my.sprite.fangs.visible = true;
            my.sprite.smile.visible = false;
        });

        // Left movement
        if (this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= 2;
            }
        }

        // Right movement
        if (this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += 2;
            }
        }
    }

}