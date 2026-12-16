// Factorio type definitions for prototypes
// Factorio API reference https://lua-api.factorio.com/latest/index.html
// Generated from JSON source https://lua-api.factorio.com/latest/prototype-api.json
// Definition source https://github.com/sguest/factorio-types
// Factorio version 2.1.28
// API version 6

declare namespace prototype {
interface ButtonStyleSpecification extends ButtonStyleSpecificationBase {
    type: 'button_style'
}

interface CreateEntityTriggerEffectItem extends CreateEntityTriggerEffectItemBase {
    type: 'create-entity'
}

interface CreateParticleTriggerEffectItem extends CreateParticleTriggerEffectItemBase {
    type: 'create-particle'
}

interface EmptyWidgetStyleSpecification extends EmptyWidgetStyleSpecificationBase {
    type: 'empty_widget_style'
}

interface LightningRuleBase extends LightningRuleBaseBase {
    type: 'impact-soundset' | 'prototype' | 'id' | 'countAsRockForFilteredDeconstruction'
}

interface SignalIDConnector extends SignalIDConnectorBase {
    type: 'virtual' | 'item' | 'fluid' | 'recipe' | 'entity' | 'space-location' | 'asteroid-chunk' | 'quality'
}

interface SliderStyleSpecification extends SliderStyleSpecificationBase {
    type: 'slider_style'
}

interface ActivateEquipmentCapsuleAction {
    /**
     * Activation is only implemented for {@link ActiveDefenseEquipmentPrototype | prototype:ActiveDefenseEquipmentPrototype}.
     */
    equipment: EquipmentID;
    type: 'equipment-remote';
}
interface ActivateImpactTriggerEffectItem extends TriggerEffectItem {
    /**
     * Name of a {@link DeliverCategory | prototype:DeliverCategory}.
     */
    deliver_category?: string;
    type: 'activate-impact';
}
interface ActivatePasteTipTrigger extends CountBasedTipTrigger {
    type: 'activate-paste';
}
/**
 * The name of an {@link ActiveTriggerPrototype | prototype:ActiveTriggerPrototype}.
 * @example ```
"chain-lightning-chain"
```
 * @example ```
"chain-lightning-turret-chain"
```
 */
type ActiveTriggerID = string;
/**
 * Root style: `"activity_bar"`
 */
interface ActivityBarStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    bar?: ElementImageSet;
    /**
     * Required on the root style.
     */
    bar_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    bar_size_ratio?: float;
    /**
     * The thickness of the bar, not the horizontal size.
     *
     * Required on the root style.
     */
    bar_width?: uint32;
    /**
     * Required on the root style.
     */
    color?: Color;
    /**
     * Required on the root style.
     */
    speed?: float;
    type: 'activity_bar_style';
}
interface ActivityMatchingModifiers {
    inverted?: boolean;
    maximum?: float;
    /**
     * Cannot be larger than `maximum`.
     */
    minimum?: float;
    multiplier?: float;
    offset?: float;
}
interface AdvancedMapGenSettings {
    asteroids?: MapGenPresetAsteroidSettings;
    difficulty_settings?: MapGenPresetDifficultySettings;
    enemy_evolution?: MapGenPresetEnemyEvolutionSettings;
    enemy_expansion?: MapGenPresetEnemyExpansionSettings;
    pollution?: MapGenPresetPollutionSettings;
}
interface AdvancedVolumeControl {
    /**
     * Volume reduction (fade-out) controlled by distance (fraction of audible distance).
     */
    attenuation?: Fade;
    /**
     * Has to be in the range [-1.0, 1.0].
     *
     * Positive values are used for night sounds, the volume of the sound is 1.0 when darkness = threshold, 0.0 when darkness = 0.0 and linearly interpolated in between.
     *
     * Negative values are used for day sounds, the sound of the sound is 0.0  when darkness = -threshold, 1.0 when darkness = 1.0 and linearly interpolated in between.
     */
    darkness_threshold?: float;
    /**
     * Volume reduction (fade-out) or increase (fade-in) controlled by zoom level.
     */
    fades?: Fades;
}
interface AggregationSpecification {
    /**
     * If `true`, already playing sounds are taken into account when checking `max_count`.
     */
    count_already_playing?: boolean;
    max_count: uint32;
    priority?: 'closest' | 'farthest' | 'newest' | 'oldest';
    /**
     * If `count_already_playing` is `true`, this will determine maximum progress when instance is counted toward playing sounds.
     */
    progress_threshold?: float;
    /**
     * If `false`, the volume of sound instances above `max_count` is calculated according to the formula `volume = (x + 1) ^ (-volume_reduction_rate)`, where `x` is the order number of an instance above the threshold.
     *
     * If `true`, sound instances above `max_count` are removed.
     */
    remove: boolean;
    /**
     * Has to be greater than or equal to 0.0.
     */
    volume_reduction_rate?: float;
}
interface AgriculturalCraneProperties {
    min_arm_extent?: double;
    min_grappler_extent?: double;
    /**
     * In degrees.
     */
    operation_angle?: float;
    origin: Vector3D;
    parts: CranePart[];
    shadow_direction: Vector3D;
    speed: AgriculturalCraneSpeed;
    telescope_default_extention?: double;
}
interface AgriculturalCraneSpeed {
    arm: AgriculturalCraneSpeedArm;
    grappler: AgriculturalCraneSpeedGrappler;
}
interface AgriculturalCraneSpeedArm {
    /**
     * Must be positive.
     */
    extension_speed?: double;
    /**
     * May not be 0.
     */
    turn_rate?: double;
}
interface AgriculturalCraneSpeedGrappler {
    allow_transpolar_movement?: boolean;
    /**
     * Must be positive.
     */
    extension_speed?: double;
    /**
     * May not be 0.
     */
    horizontal_turn_rate?: double;
    /**
     * May not be 0.
     */
    vertical_turn_rate?: double;
}
/**
 * The name of an {@link AirbornePollutantPrototype | prototype:AirbornePollutantPrototype}.
 * @example ```
"pollution"
```
 * @example ```
"spores"
```
 */
type AirbornePollutantID = string;
/**
 * A string that specifies where a GUI element should be.
 */
type Alignment = 'top-left' | 'middle-left' | /**
 * The same as `"middle-left"`
 */
'left' | 'bottom-left' | 'top-center' | 'middle-center' | /**
 * The same as `"middle-center"`
 */
'center' | 'bottom-center' | 'top-right' | 'middle-right' | /**
 * The same as `"middle-right"`
 */
'right' | 'bottom-right';
/**
 * Triggered when using the "build ghost" hotkey to build something.
 */
interface AlternativeBuildTipTrigger extends CountBasedTipTrigger {
    type: 'alternative-build';
}
/**
 * Lets the game know in what instances the audio file is played.
 */
type AmbientSoundType = /**
 * This track is only played in the main menu.
 */
'menu-track' | /**
 * This track is played interleaved (alternating) with `"interlude"` tracks.
 */
'main-track' | /**
 * This track is played when a character steps on a new surface for the first time. Only one `"hero-track"` per planet or space platform is allowed.
 */
'hero-track' | /**
 * This track is played interleaved (alternating) with `"main-track"` tracks.
 */
'interlude' | /**
 * This track is only played by script.
 */
'script-track';
/**
 * The name of an {@link AmmoCategory | prototype:AmmoCategory}.
 * @example ```
"bullet"
```
 * @example ```
"melee"
```
 */
type AmmoCategoryID = string;
interface AmmoDamageModifier extends BaseModifier {
    /**
     * Name of the {@link AmmoCategory | prototype:AmmoCategory} that is affected.
     */
    ammo_category: AmmoCategoryID;
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    /**
     * Modification value, which will be added to the current ammo damage modifier upon researching.
     */
    modifier: double;
    type: 'ammo-damage';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * Used to allow specifying different ammo effects depending on which kind of entity the ammo is used in.
 *
 * If ammo is used in an entity that isn't covered by the defined source_types, e.g. only `"player"` and `"vehicle"` are defined and the ammo is used by a turret, the first defined AmmoType in the {@link AmmoItemPrototype::ammo_type | prototype:AmmoItemPrototype::ammo_type} array is used.
 */
type AmmoSourceType = 'default' | 'player' | 'turret' | 'vehicle';
/**
 * Definition of actual parameters used in attack.
 */
interface AmmoType {
    /**
     * Describes actions taken upon attack happening.
     */
    action?: Trigger;
    /**
     * When true, the gun will be able to shoot even when the target is out of range. Only applies when `target_type` equals `"position"`. The gun will fire at the maximum range in the direction of the target position.
     */
    clamp_position?: boolean;
    consumption_modifier?: float;
    cooldown_modifier?: double;
    /**
     * Energy consumption of a single shot, if applicable.
     */
    energy_consumption?: Energy;
    /**
     * If true, attacks will always be clamped to max range even if the target is within range. Used for shotguns.
     */
    force_clamp_to_max_range?: boolean;
    /**
     * Affects the `range` value of the shooting gun prototype's {@link BaseAttackParameters | prototype:BaseAttackParameters} to give a modified maximum range. The `min_range` value of the gun is unaffected.
     *
     * This has no effect on artillery turrets and wagons even though the bonus appears in the GUI. {@link Forum thread | https://forums.factorio.com/103658}.
     */
    range_modifier?: double;
    /**
     * Only exists (and is then mandatory) if the {@link AmmoItemPrototype::ammo_type | prototype:AmmoItemPrototype::ammo_type} this AmmoType is defined on has multiple ammo types.
     *
     * Defines for which kind of entity this ammo type applies. Each entity kind can only be used once per array.
     */
    source_type?: AmmoSourceType;
    /**
     * List of entities that can be targeted by this ammo type.
     */
    target_filter?: EntityID[];
    /**
     * `"entity"` fires at an entity, `"position"` fires directly at a position, `"direction"` fires in a direction.
     *
     * If this is `"entity"`, `clamp_position` is forced to be `false`.
     */
    target_type?: 'entity' | 'position' | 'direction';
}
interface AndTipTrigger {
    /**
     * If all of the triggers are fulfilled, this trigger is considered fulfilled.
     */
    triggers: TipTrigger[];
    type: 'and';
}
interface AnimatedVector {
    direction_shift?: DirectionShift;
    /**
     * Default render layer for the rotations.
     */
    render_layer?: RenderLayer;
    rotations: VectorRotation[];
}
/**
 * Specifies an animation that can be used in the game.
 *
 * Note that if any frame of the animation is specified from the same source as any other {@link Sprite | prototype:Sprite} or frame of other animation, it will be shared.
 * @example ```
-- simple animation
horizontal_animation =
{
  filename = "__base__/graphics/entity/steam-engine/steam-engine-H.png",
  width = 352,
  height = 257,
  frame_count = 32,
  line_length = 8,
  shift = {0.03125, -0.1484375}
}
```
 * @example ```
-- animation with layers
horizontal_animation =
{
  layers =
  {
    {
      filename = "__base__/graphics/entity/steam-engine/steam-engine-H.png",
      width = 352,
      height = 257,
      frame_count = 32,
      line_length = 8,
      shift = {0.03125, -0.15625}
    },
    {
      filename = "__base__/graphics/entity/steam-engine/steam-engine-H-shadow.png",
      width = 508,
      height = 160,
      frame_count = 32,
      line_length = 8,
      draw_as_shadow = true,
      shift = {1.5, 0.75}
    }
  }
}
```
 */
interface Animation extends AnimationParameters {
    /**
     * Only loaded if `layers` is not defined. Mandatory if neither `stripes` nor `filenames` are defined.
     *
     * The path to the sprite file to use.
     */
    filename?: FileName;
    /**
     * Only loaded if neither `layers` nor `stripes` are defined.
     */
    filenames?: FileName[];
    /**
     * If this property is present, all Animation definitions have to be placed as entries in the array, and they will all be loaded from there. `layers` may not be an empty table. Each definition in the array may also have the `layers` property.
     *
     * `animation_speed` and `max_advance` of the first layer are used for all layers. All layers will run at the same speed.
     *
     * If this property is present, all other properties, including those inherited from AnimationParameters, are ignored.
     */
    layers?: Animation[];
    /**
     * Only loaded if `layers` is not defined. Mandatory if `filenames` is defined.
     */
    lines_per_file?: uint32;
    /**
     * Only loaded if `layers` is not defined and if `filenames` is defined.
     */
    slice?: uint32;
    /**
     * Only loaded if `layers` is not defined.
     */
    stripes?: Stripe[];
}
/**
 * If this is loaded as a single Animation, it applies to all directions. Any direction that is not defined defaults to the north animation.
 */
type Animation4Way = {
    east?: Animation;
    north: Animation;
    north_east?: Animation;
    north_west?: Animation;
    south?: Animation;
    south_east?: Animation;
    south_west?: Animation;
    west?: Animation;
} | Animation;
interface AnimationElement {
    always_draw?: boolean;
    animation?: Animation;
    apply_tint?: boolean;
    render_layer?: RenderLayer;
    /**
     * Used to determine render order for sprites with the same `render_layer` in the same position. Sprites with a higher `secondary_draw_order` are drawn on top.
     */
    secondary_draw_order?: int8;
}
/**
 * This is a list of 1-based frame indices into the spritesheet. The actual length of the animation will then be the length of the frame_sequence (times `repeat_count`, plus the length minus two if `run_mode` is `"forward-then-backward"`). There is a limit for (actual) animation length of 255 frames.
 *
 * Indices can be used in any order, repeated or not used at all. Unused frames are not loaded into VRAM at all, frames referenced multiple times are loaded just once, see {@link here | https://forums.factorio.com/53202}.
 * @example ```
-- Trivial example - frame_sequence defines same sequence in which the animation would load by default,
-- so it is useless in this case:
frame_count = 4,
frame_sequence = { 1, 2, 3, 4 }
```
 * @example ```
-- Usage example - first five times repeat frame 2, then alternate between 4 and 3 two times. Frame 1 is not used:
frame_count = 4,
frame_sequence = { 2, 2, 2, 2, 2, 4, 3, 4, 3 }
```
 * @example ```
-- Complex example - animation contains different layers with different frame counts:
local custom_frame_sequence = { 2, 2, 2, 2, 2, 4, 3, 4, 3 }
layers =
{
  {
    -- Animation with custom frame sequence
    frame_count = 4,
    frame_sequence = custom_frame_sequence,
  },
  {
    -- Single sprite that's repeated
    repeat_count = #custom_frame_sequence,
  },
  {
    -- Other animation with different frame count
    -- Assuming: #custom_frame_sequence < frame_count
    frame_count = #custom_frame_sequence,
  },
}
```
 */
type AnimationFrameSequence = uint16[];
interface AnimationParameters extends SpriteParameters {
    /**
     * If `true`, the animation frame count may be cut to half depending on detected hardware and other graphics settings.
     */
    allow_reducing_frames?: boolean;
    /**
     * Modifier of the animation playing speed, the default of `1` means one animation frame per tick (60 fps). The speed of playing can often vary depending on the usage (output of steam engine for example). Has to be greater than `0`.
     */
    animation_speed?: float;
    /**
     * Number of slices this is sliced into when using the "optimized atlas packing" option. If you are a modder, you can just ignore this property. Example: If this is 4, the sprite will be sliced into a 4×4 grid.
     */
    dice?: uint8;
    /**
     * Same as `dice` above, but this specifies only how many slices there are on the x axis.
     */
    dice_x?: uint8;
    /**
     * Same as `dice` above, but this specifies only how many slices there are on the y axis.
     */
    dice_y?: uint8;
    /**
     * Can't be `0`.
     */
    frame_count?: uint32;
    frame_sequence?: AnimationFrameSequence;
    /**
     * Unused.
     */
    generate_sdf?: boolean;
    /**
     * Mandatory if `size` is not defined.
     *
     * Height of one frame in pixels, from 0-4096.
     */
    height?: SpriteSizeType;
    /**
     * Specifies how many pictures are on each horizontal line in the image file. `0` means that all the pictures are in one horizontal line. Once the specified number of pictures are loaded from a line, the pictures from the next line are loaded. This is to allow having longer animations loaded in to Factorio's graphics matrix than the game engine's width limit of 8192px per input file. The restriction on input files is to be compatible with most graphics cards.
     */
    line_length?: uint32;
    /**
     * Maximum amount of frames the animation can move forward in one update. Useful to cap the animation speed on entities where it is variable, such as car animations.
     */
    max_advance?: float;
    /**
     * Only loaded if this is an icon, that is it has the flag `"group=icon"` or `"group=gui"`.
     *
     * Note that `mipmap_count` doesn't make sense in an animation, as it is not possible to layout mipmaps in a way that would load both the animation and the mipmaps correctly (besides animations with just one frame). See {@link here | https://forums.factorio.com/viewtopic.php?p=549058#p549058}.
     */
    mipmap_count?: uint8;
    /**
     * How many times to repeat the animation to complete an animation cycle. E.g. if one layer is 10 frames, a second layer of 1 frame would need `repeat_count = 10` to match the complete cycle.
     */
    repeat_count?: uint8;
    run_mode?: AnimationRunMode;
    /**
     * The width and height of one frame. If this is a tuple, the first member of the tuple is the width and the second is the height. Otherwise the size is both width and height. Width and height may only be in the range of 0-4096.
     */
    size?: SpriteSizeType | [
        SpriteSizeType,
        SpriteSizeType
    ];
    /**
     * Mandatory if `size` is not defined.
     *
     * Width of one frame in pixels, from 0-4096.
     */
    width?: SpriteSizeType;
}
type AnimationRunMode = 'forward' | 'backward' | /**
 * Does not repeat the first and last frame when running backwards.
 */
'forward-then-backward';
interface AnimationSheet extends AnimationParameters {
    /**
     * Only loaded, and mandatory if `filenames` is not defined.
     *
     * The path to the animation file to use.
     */
    filename?: FileName;
    filenames?: FileName[];
    line_length?: uint32;
    /**
     * Mandatory if `filenames` is defined.
     */
    lines_per_file?: uint32;
    variation_count: uint32;
}
/**
 * @example ```
-- array of animations
animations =
{
  {
    filename = "__base__/graphics/entity/explosion-gunshot/explosion-gunshot.png",
    draw_as_glow = true,
    priority = "extra-high",
    width = 34,
    height = 38,
    frame_count = 2,
    animation_speed = 1.5,
    shift = {0, 0}
  },
  {
    filename = "__base__/graphics/entity/explosion-gunshot/explosion-gunshot.png",
    draw_as_glow = true,
    priority = "extra-high",
    width = 34,
    height = 38,
    x = 34 * 2,
    frame_count = 2,
    animation_speed = 1.5,
    shift = {0, 0}
  },
  -- [...]
}
```
 * @example ```
-- animation sheet using "sheet"
pictures =
{
  sheet =
  {
    filename = "__base__/graphics/entity/character/footprints.png",
    line_length = 2,
    frame_count = 2,
    width = 30,
    height = 22,
    shift = util.by_pixel(0.25, 0.25),
    scale = 0.5,
    variation_count = 8
  }
}
```
 */
type AnimationVariations = {
    /**
     * The variations are arranged vertically in the file, one row for each variation.
     */
    sheet?: AnimationSheet;
    /**
     * Only loaded if `sheet` is not defined.
     */
    sheets?: AnimationSheet[];
} | Animation | Animation[];
/**
 * Any basic type (string, number, boolean) or table.
 */
type AnyBasic = string | boolean | number | table;
/**
 * A union of all prototypes. A specific prototype is loaded based on the value of the `type` key.
 *
 * See the {@link Prototypes page | prototype:prototypes} for more information.
 */
type AnyPrototype = /**
 * `'accumulator'`
 */
AccumulatorPrototype | /**
 * `'achievement'`
 */
AchievementPrototype | /**
 * `'active-defense-equipment'`
 */
ActiveDefenseEquipmentPrototype | /**
 * `'agricultural-tower'`
 */
AgriculturalTowerPrototype | /**
 * `'airborne-pollutant'`
 */
AirbornePollutantPrototype | /**
 * `'ambient-sound'`
 */
AmbientSound | /**
 * `'ammo-category'`
 */
AmmoCategory | /**
 * `'ammo'`
 */
AmmoItemPrototype | /**
 * `'ammo-turret'`
 */
AmmoTurretPrototype | /**
 * `'animation'`
 */
AnimationPrototype | /**
 * `'arithmetic-combinator'`
 */
ArithmeticCombinatorPrototype | /**
 * `'armor'`
 */
ArmorPrototype | /**
 * `'arrow'`
 */
ArrowPrototype | /**
 * `'artillery-flare'`
 */
ArtilleryFlarePrototype | /**
 * `'artillery-projectile'`
 */
ArtilleryProjectilePrototype | /**
 * `'artillery-turret'`
 */
ArtilleryTurretPrototype | /**
 * `'artillery-wagon'`
 */
ArtilleryWagonPrototype | /**
 * `'assembling-machine'`
 */
AssemblingMachinePrototype | /**
 * `'asteroid-chunk'`
 */
AsteroidChunkPrototype | /**
 * `'asteroid-collector'`
 */
AsteroidCollectorPrototype | /**
 * `'asteroid'`
 */
AsteroidPrototype | /**
 * `'autoplace-control'`
 */
AutoplaceControl | /**
 * `'battery-equipment'`
 */
BatteryEquipmentPrototype | /**
 * `'beacon'`
 */
BeaconPrototype | /**
 * `'beam'`
 */
BeamPrototype | /**
 * `'belt-immunity-equipment'`
 */
BeltImmunityEquipmentPrototype | /**
 * `'blueprint-book'`
 */
BlueprintBookPrototype | /**
 * `'blueprint'`
 */
BlueprintItemPrototype | /**
 * `'boiler'`
 */
BoilerPrototype | /**
 * `'build-entity-achievement'`
 */
BuildEntityAchievementPrototype | /**
 * `'burner-generator'`
 */
BurnerGeneratorPrototype | /**
 * `'burner-usage'`
 */
BurnerUsagePrototype | /**
 * `'capsule'`
 */
CapsulePrototype | /**
 * `'capture-robot'`
 */
CaptureRobotPrototype | /**
 * `'car'`
 */
CarPrototype | /**
 * `'cargo-bay'`
 */
CargoBayPrototype | /**
 * `'cargo-landing-pad'`
 */
CargoLandingPadPrototype | /**
 * `'cargo-pod'`
 */
CargoPodPrototype | /**
 * `'cargo-wagon'`
 */
CargoWagonPrototype | /**
 * `'chain-active-trigger'`
 */
ChainActiveTriggerPrototype | /**
 * `'change-surface-achievement'`
 */
ChangedSurfaceAchievementPrototype | /**
 * `'character-corpse'`
 */
CharacterCorpsePrototype | /**
 * `'character'`
 */
CharacterPrototype | /**
 * `'cliff'`
 */
CliffPrototype | /**
 * `'collision-layer'`
 */
CollisionLayerPrototype | /**
 * `'combat-robot-count-achievement'`
 */
CombatRobotCountAchievementPrototype | /**
 * `'combat-robot'`
 */
CombatRobotPrototype | /**
 * `'complete-objective-achievement'`
 */
CompleteObjectiveAchievementPrototype | /**
 * `'constant-combinator'`
 */
ConstantCombinatorPrototype | /**
 * `'construct-with-robots-achievement'`
 */
ConstructWithRobotsAchievementPrototype | /**
 * `'construction-robot'`
 */
ConstructionRobotPrototype | /**
 * `'container'`
 */
ContainerPrototype | /**
 * `'copy-paste-tool'`
 */
CopyPasteToolPrototype | /**
 * `'corpse'`
 */
CorpsePrototype | /**
 * `'create-platform-achievement'`
 */
CreatePlatformAchievementPrototype | /**
 * `'curved-rail-a'`
 */
CurvedRailAPrototype | /**
 * `'curved-rail-b'`
 */
CurvedRailBPrototype | /**
 * `'custom-event'`
 */
CustomEventPrototype | /**
 * `'custom-input'`
 */
CustomInputPrototype | /**
 * `'damage-type'`
 */
DamageType | /**
 * `'decider-combinator'`
 */
DeciderCombinatorPrototype | /**
 * `'deconstruct-with-robots-achievement'`
 */
DeconstructWithRobotsAchievementPrototype | /**
 * `'deconstructible-tile-proxy'`
 */
DeconstructibleTileProxyPrototype | /**
 * `'deconstruction-item'`
 */
DeconstructionItemPrototype | /**
 * `'optimized-decorative'`
 */
DecorativePrototype | /**
 * `'delayed-active-trigger'`
 */
DelayedActiveTriggerPrototype | /**
 * `'deliver-by-robots-achievement'`
 */
DeliverByRobotsAchievementPrototype | /**
 * `'deliver-category'`
 */
DeliverCategory | /**
 * `'deliver-impact-combination'`
 */
DeliverImpactCombination | /**
 * `'deplete-resource-achievement'`
 */
DepleteResourceAchievementPrototype | /**
 * `'destroy-cliff-achievement'`
 */
DestroyCliffAchievementPrototype | /**
 * `'display-panel'`
 */
DisplayPanelPrototype | /**
 * `'dont-build-entity-achievement'`
 */
DontBuildEntityAchievementPrototype | /**
 * `'dont-craft-manually-achievement'`
 */
DontCraftManuallyAchievementPrototype | /**
 * `'dont-kill-manually-achievement'`
 */
DontKillManuallyAchievementPrototype | /**
 * `'dont-research-before-researching-achievement'`
 */
DontResearchBeforeResearchingAchievementPrototype | /**
 * `'dont-use-entity-in-energy-production-achievement'`
 */
DontUseEntityInEnergyProductionAchievementPrototype | /**
 * `'editor-controller'`
 */
EditorControllerPrototype | /**
 * `'electric-energy-interface-equipment'`
 */
ElectricEnergyInterfaceEquipmentPrototype | /**
 * `'electric-energy-interface'`
 */
ElectricEnergyInterfacePrototype | /**
 * `'electric-pole'`
 */
ElectricPolePrototype | /**
 * `'electric-turret'`
 */
ElectricTurretPrototype | /**
 * `'elevated-curved-rail-a'`
 */
ElevatedCurvedRailAPrototype | /**
 * `'elevated-curved-rail-b'`
 */
ElevatedCurvedRailBPrototype | /**
 * `'elevated-half-diagonal-rail'`
 */
ElevatedHalfDiagonalRailPrototype | /**
 * `'elevated-straight-rail'`
 */
ElevatedStraightRailPrototype | /**
 * `'unit-spawner'`
 */
EnemySpawnerPrototype | /**
 * `'energy-shield-equipment'`
 */
EnergyShieldEquipmentPrototype | /**
 * `'entity-ghost'`
 */
EntityGhostPrototype | /**
 * `'equip-armor-achievement'`
 */
EquipArmorAchievementPrototype | /**
 * `'equipment-category'`
 */
EquipmentCategory | /**
 * `'equipment-ghost'`
 */
EquipmentGhostPrototype | /**
 * `'equipment-grid'`
 */
EquipmentGridPrototype | /**
 * `'explosion'`
 */
ExplosionPrototype | /**
 * `'fire'`
 */
FireFlamePrototype | /**
 * `'fish'`
 */
FishPrototype | /**
 * `'fluid'`
 */
FluidPrototype | /**
 * `'stream'`
 */
FluidStreamPrototype | /**
 * `'fluid-turret'`
 */
FluidTurretPrototype | /**
 * `'fluid-wagon'`
 */
FluidWagonPrototype | /**
 * `'font'`
 */
FontPrototype | /**
 * `'fuel-category'`
 */
FuelCategory | /**
 * `'furnace'`
 */
FurnacePrototype | /**
 * `'fusion-generator'`
 */
FusionGeneratorPrototype | /**
 * `'fusion-reactor'`
 */
FusionReactorPrototype | /**
 * `'gate'`
 */
GatePrototype | /**
 * `'generator-equipment'`
 */
GeneratorEquipmentPrototype | /**
 * `'generator'`
 */
GeneratorPrototype | /**
 * `'god-controller'`
 */
GodControllerPrototype | /**
 * `'group-attack-achievement'`
 */
GroupAttackAchievementPrototype | /**
 * `'gui-style'`
 */
GuiStyle | /**
 * `'gun'`
 */
GunPrototype | /**
 * `'half-diagonal-rail'`
 */
HalfDiagonalRailPrototype | /**
 * `'heat-interface'`
 */
HeatInterfacePrototype | /**
 * `'heat-pipe'`
 */
HeatPipePrototype | /**
 * `'highlight-box'`
 */
HighlightBoxEntityPrototype | /**
 * `'impact-category'`
 */
ImpactCategory | /**
 * `'infinity-cargo-wagon'`
 */
InfinityCargoWagonPrototype | /**
 * `'infinity-container'`
 */
InfinityContainerPrototype | /**
 * `'infinity-pipe'`
 */
InfinityPipePrototype | /**
 * `'inserter'`
 */
InserterPrototype | /**
 * `'inventory-bonus-equipment'`
 */
InventoryBonusEquipmentPrototype | /**
 * `'item-entity'`
 */
ItemEntityPrototype | /**
 * `'item-group'`
 */
ItemGroup | /**
 * `'item'`
 */
ItemPrototype | /**
 * `'item-request-proxy'`
 */
ItemRequestProxyPrototype | /**
 * `'item-subgroup'`
 */
ItemSubGroup | /**
 * `'item-with-entity-data'`
 */
ItemWithEntityDataPrototype | /**
 * `'item-with-inventory'`
 */
ItemWithInventoryPrototype | /**
 * `'item-with-label'`
 */
ItemWithLabelPrototype | /**
 * `'item-with-tags'`
 */
ItemWithTagsPrototype | /**
 * `'kill-achievement'`
 */
KillAchievementPrototype | /**
 * `'lab'`
 */
LabPrototype | /**
 * `'lamp'`
 */
LampPrototype | /**
 * `'land-mine'`
 */
LandMinePrototype | /**
 * `'lane-splitter'`
 */
LaneSplitterPrototype | /**
 * `'legacy-curved-rail'`
 */
LegacyCurvedRailPrototype | /**
 * `'legacy-straight-rail'`
 */
LegacyStraightRailPrototype | /**
 * `'lightning-attractor'`
 */
LightningAttractorPrototype | /**
 * `'lightning'`
 */
LightningPrototype | /**
 * `'linked-belt'`
 */
LinkedBeltPrototype | /**
 * `'linked-container'`
 */
LinkedContainerPrototype | /**
 * `'loader-1x1'`
 */
Loader1x1Prototype | /**
 * `'loader'`
 */
Loader1x2Prototype | /**
 * `'locomotive'`
 */
LocomotivePrototype | /**
 * `'logistic-container'`
 */
LogisticContainerPrototype | /**
 * `'logistic-robot'`
 */
LogisticRobotPrototype | /**
 * `'map-gen-presets'`
 */
MapGenPresets | /**
 * `'map-settings'`
 */
MapSettings | /**
 * `'market'`
 */
MarketPrototype | /**
 * `'mining-drill'`
 */
MiningDrillPrototype | /**
 * `'mod-data'`
 */
ModData | /**
 * `'module-category'`
 */
ModuleCategory | /**
 * `'module'`
 */
ModulePrototype | /**
 * `'module-transfer-achievement'`
 */
ModuleTransferAchievementPrototype | /**
 * `'mouse-cursor'`
 */
MouseCursor | /**
 * `'movement-bonus-equipment'`
 */
MovementBonusEquipmentPrototype | /**
 * `'noise-expression'`
 */
NamedNoiseExpression | /**
 * `'noise-function'`
 */
NamedNoiseFunction | /**
 * `'night-vision-equipment'`
 */
NightVisionEquipmentPrototype | /**
 * `'offshore-pump'`
 */
OffshorePumpPrototype | /**
 * `'optimized-particle'`
 */
ParticlePrototype | /**
 * `'particle-source'`
 */
ParticleSourcePrototype | /**
 * `'pipe'`
 */
PipePrototype | /**
 * `'pipe-to-ground'`
 */
PipeToGroundPrototype | /**
 * `'place-equipment-achievement'`
 */
PlaceEquipmentAchievementPrototype | /**
 * `'planet'`
 */
PlanetPrototype | /**
 * `'plant'`
 */
PlantPrototype | /**
 * `'player-damaged-achievement'`
 */
PlayerDamagedAchievementPrototype | /**
 * `'player-port'`
 */
PlayerPortPrototype | /**
 * `'power-switch'`
 */
PowerSwitchPrototype | /**
 * `'procession-layer-inheritance-group'`
 */
ProcessionLayerInheritanceGroup | /**
 * `'procession'`
 */
ProcessionPrototype | /**
 * `'produce-achievement'`
 */
ProduceAchievementPrototype | /**
 * `'produce-per-hour-achievement'`
 */
ProducePerHourAchievementPrototype | /**
 * `'programmable-speaker'`
 */
ProgrammableSpeakerPrototype | /**
 * `'projectile'`
 */
ProjectilePrototype | /**
 * `'proxy-container'`
 */
ProxyContainerPrototype | /**
 * `'pump'`
 */
PumpPrototype | /**
 * `'quality'`
 */
QualityPrototype | /**
 * `'radar'`
 */
RadarPrototype | /**
 * `'rail-chain-signal'`
 */
RailChainSignalPrototype | /**
 * `'rail-planner'`
 */
RailPlannerPrototype | /**
 * `'rail-ramp'`
 */
RailRampPrototype | /**
 * `'rail-remnants'`
 */
RailRemnantsPrototype | /**
 * `'rail-signal'`
 */
RailSignalPrototype | /**
 * `'rail-support'`
 */
RailSupportPrototype | /**
 * `'reactor'`
 */
ReactorPrototype | /**
 * `'recipe-category'`
 */
RecipeCategory | /**
 * `'recipe'`
 */
RecipePrototype | /**
 * `'remote-controller'`
 */
RemoteControllerPrototype | /**
 * `'repair-tool'`
 */
RepairToolPrototype | /**
 * `'research-achievement'`
 */
ResearchAchievementPrototype | /**
 * `'research-with-science-pack-achievement'`
 */
ResearchWithSciencePackAchievementPrototype | /**
 * `'resource-category'`
 */
ResourceCategory | /**
 * `'resource'`
 */
ResourceEntityPrototype | /**
 * `'roboport-equipment'`
 */
RoboportEquipmentPrototype | /**
 * `'roboport'`
 */
RoboportPrototype | /**
 * `'rocket-silo'`
 */
RocketSiloPrototype | /**
 * `'rocket-silo-rocket'`
 */
RocketSiloRocketPrototype | /**
 * `'rocket-silo-rocket-shadow'`
 */
RocketSiloRocketShadowPrototype | /**
 * `'rotated-animation'`
 */
RotatedAnimationPrototype | /**
 * `'segment'`
 */
SegmentPrototype | /**
 * `'segmented-unit'`
 */
SegmentedUnitPrototype | /**
 * `'selection-tool'`
 */
SelectionToolPrototype | /**
 * `'selector-combinator'`
 */
SelectorCombinatorPrototype | /**
 * `'shoot-achievement'`
 */
ShootAchievementPrototype | /**
 * `'shortcut'`
 */
ShortcutPrototype | /**
 * `'simple-entity'`
 */
SimpleEntityPrototype | /**
 * `'simple-entity-with-force'`
 */
SimpleEntityWithForcePrototype | /**
 * `'simple-entity-with-owner'`
 */
SimpleEntityWithOwnerPrototype | /**
 * `'smoke-with-trigger'`
 */
SmokeWithTriggerPrototype | /**
 * `'solar-panel-equipment'`
 */
SolarPanelEquipmentPrototype | /**
 * `'solar-panel'`
 */
SolarPanelPrototype | /**
 * `'sound'`
 */
SoundPrototype | /**
 * `'space-connection-distance-traveled-achievement'`
 */
SpaceConnectionDistanceTraveledAchievementPrototype | /**
 * `'space-connection'`
 */
SpaceConnectionPrototype | /**
 * `'space-location'`
 */
SpaceLocationPrototype | /**
 * `'space-platform-hub'`
 */
SpacePlatformHubPrototype | /**
 * `'space-platform-starter-pack'`
 */
SpacePlatformStarterPackPrototype | /**
 * `'spectator-controller'`
 */
SpectatorControllerPrototype | /**
 * `'speech-bubble'`
 */
SpeechBubblePrototype | /**
 * `'spider-leg'`
 */
SpiderLegPrototype | /**
 * `'spider-unit'`
 */
SpiderUnitPrototype | /**
 * `'spider-vehicle'`
 */
SpiderVehiclePrototype | /**
 * `'spidertron-remote'`
 */
SpidertronRemotePrototype | /**
 * `'splitter'`
 */
SplitterPrototype | /**
 * `'sprite'`
 */
SpritePrototype | /**
 * `'sticker'`
 */
StickerPrototype | /**
 * `'storage-tank'`
 */
StorageTankPrototype | /**
 * `'straight-rail'`
 */
StraightRailPrototype | /**
 * `'surface-property'`
 */
SurfacePropertyPrototype | /**
 * `'surface'`
 */
SurfacePrototype | /**
 * `'technology'`
 */
TechnologyPrototype | /**
 * `'temporary-container'`
 */
TemporaryContainerPrototype | /**
 * `'thruster'`
 */
ThrusterPrototype | /**
 * `'tile-effect'`
 */
TileEffectDefinition | /**
 * `'tile-ghost'`
 */
TileGhostPrototype | /**
 * `'tile'`
 */
TilePrototype | /**
 * `'tips-and-tricks-item'`
 */
TipsAndTricksItem | /**
 * `'tips-and-tricks-item-category'`
 */
TipsAndTricksItemCategory | /**
 * `'tool'`
 */
ToolPrototype | /**
 * `'train-path-achievement'`
 */
TrainPathAchievementPrototype | /**
 * `'train-stop'`
 */
TrainStopPrototype | /**
 * `'transport-belt'`
 */
TransportBeltPrototype | /**
 * `'tree'`
 */
TreePrototype | /**
 * `'trigger-target-type'`
 */
TriggerTargetType | /**
 * `'trivial-smoke'`
 */
TrivialSmokePrototype | /**
 * `'turret'`
 */
TurretPrototype | /**
 * `'tutorial'`
 */
TutorialDefinition | /**
 * `'underground-belt'`
 */
UndergroundBeltPrototype | /**
 * `'unit'`
 */
UnitPrototype | /**
 * `'upgrade-item'`
 */
UpgradeItemPrototype | /**
 * `'use-entity-in-energy-production-achievement'`
 */
UseEntityInEnergyProductionAchievementPrototype | /**
 * `'use-item-achievement'`
 */
UseItemAchievementPrototype | /**
 * `'utility-constants'`
 */
UtilityConstants | /**
 * `'utility-sounds'`
 */
UtilitySounds | /**
 * `'utility-sprites'`
 */
UtilitySprites | /**
 * `'valve'`
 */
ValvePrototype | /**
 * `'virtual-signal'`
 */
VirtualSignalPrototype | /**
 * `'wall'`
 */
WallPrototype;
/**
 * Triggered when a {@link space platform starter pack | prototype:SpacePlatformStarterPackPrototype} is used to create a space platform.
 */
interface ApplyStarterPackTipTrigger extends CountBasedTipTrigger {
    type: 'apply-starter-pack';
}
/**
 * Refers to tints defined in {@link TilePrototype::particle_tints | prototype:TilePrototype::particle_tints}.
 */
type ApplyTileTint = 'primary' | 'secondary';
interface AreaTriggerItem extends TriggerItem {
    collision_mode?: 'distance-from-collision-box' | 'distance-from-center';
    radius: double;
    require_origin_is_valid?: boolean;
    show_in_tooltip?: boolean;
    target_enemies?: boolean;
    target_entities?: boolean;
    trigger_from_target?: boolean;
    type: 'area';
}
interface ArtilleryRangeModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'artillery-range';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface ArtilleryRemoteCapsuleAction {
    /**
     * Name of an {@link ArtilleryFlarePrototype | prototype:ArtilleryFlarePrototype}.
     */
    flare: EntityID;
    play_sound_on_failure?: boolean;
    type: 'artillery-remote';
}
interface ArtilleryTriggerDelivery extends TriggerDeliveryItem {
    /**
     * Maximum deviation of the projectile from source orientation, in +/- (`x radians / 2`). Example: `3.14 radians -> +/- (180° / 2)`, meaning up to 90° deviation in either direction of rotation.
     */
    direction_deviation?: float;
    /**
     * Name of a {@link ArtilleryProjectilePrototype | prototype:ArtilleryProjectilePrototype}.
     */
    projectile: EntityID;
    range_deviation?: float;
    starting_speed: float;
    starting_speed_deviation?: float;
    trigger_fired_artillery?: boolean;
    type: 'artillery';
}
/**
 * The name of an {@link AsteroidChunkPrototype | prototype:AsteroidChunkPrototype}.
 * @example ```
"metallic-asteroid-chunk"
```
 * @example ```
"oxide-asteroid-chunk"
```
 */
type AsteroidChunkID = string;
interface AsteroidCollectorGraphicsSet {
    animation?: Animation4Way;
    arm_head_animation?: RotatedAnimation;
    arm_head_top_animation?: RotatedAnimation;
    arm_link?: RotatedSprite;
    below_arm_pictures?: RotatedSprite;
    below_ground_pictures?: RotatedSprite;
    status_lamp_picture_full?: RotatedSprite;
    status_lamp_picture_off?: RotatedSprite;
    status_lamp_picture_on?: RotatedSprite;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface AsteroidGraphicsSet {
    ambient_light?: Color;
    brightness?: float;
    light_width?: float;
    lights?: LightProperties | LightProperties[];
    normal_strength?: float;
    rotation_speed?: float;
    specular_power?: float;
    specular_purity?: float;
    specular_strength?: float;
    sprite?: Sprite;
    sss_amount?: float;
    sss_contrast?: float;
    variations?: AsteroidVariation | AsteroidVariation[];
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface AsteroidSettings {
    max_ray_portals_expanded_per_tick: uint32;
    spawning_rate: double;
}
interface AsteroidSpawnPoint {
    /**
     * Facing the north. Must be in `[0, 1]` range.
     */
    angle_when_stopped?: float;
    /**
     * Must be >= 0.
     */
    probability: double;
    /**
     * Must be > 0.
     */
    speed: double;
}
interface AsteroidVariation {
    color_texture: Sprite;
    normal_map: Sprite;
    roughness_map: Sprite;
    shadow_shift?: Vector;
}
/**
 * Loaded as one of the {@link BaseAttackParameters | prototype:BaseAttackParameters} extensions, based on the value of the `type` key.
 */
type AttackParameters = /**
 * Loaded when the `type` is `"projectile"`.
 */
ProjectileAttackParameters | /**
 * Loaded when the `type` is `"beam"`.
 */
BeamAttackParameters | /**
 * Loaded when the `type` is `"stream"`.
 */
StreamAttackParameters;
interface AttackReactionItem {
    action?: Trigger;
    damage_type?: DamageTypeID;
    range: float;
    reaction_modifier?: float;
}
interface Attenuation {
    curve_type: AttenuationType;
    tuning_parameter?: float;
}
type AttenuationType = 'none' | 'linear' | 'logarithmic' | 'exponential' | 'cosine' | 'S-curve';
/**
 * The name of an {@link AutoplaceControl | prototype:AutoplaceControl}.
 * @example ```
"copper-ore"
```
 * @example ```
"trees"
```
 */
type AutoplaceControlID = string;
interface AutoplaceSettings {
    /**
     * Overrides the FrequencySizeRichness provided to the {@link AutoplaceSpecification | prototype:AutoplaceSpecification} of the entity/tile/decorative. Takes priority over the FrequencySizeRichness set in the {@link autoplace control | prototype:AutoplaceSpecification::control}.
     */
    settings?: Record<EntityID | TileID | DecorativeID, FrequencySizeRichness>;
    /**
     * Whether missing autoplace names for this type should be default enabled.
     */
    treat_missing_as_default?: boolean;
}
/**
 * Autoplace specification is used to determine which entities are placed when generating map. Currently it is used for enemy bases, tiles, resources and other entities (trees, fishes, etc.).
 *
 * Autoplace specification describe conditions for placing tiles, entities, and decoratives during surface generation. Autoplace specification defines probability of placement on any given tile and richness, which has different meaning depending on the thing being placed.
 */
interface AutoplaceSpecification {
    /**
     * Name of the {@link AutoplaceControl | prototype:AutoplaceControl} (row in the map generator GUI) that applies to this entity.
     */
    control?: AutoplaceControlID;
    /**
     * Indicates whether the thing should be placed even if {@link MapGenSettings | runtime:MapGenSettings} do not provide frequency/size/richness for it. (either for the specific prototype or for the control named by AutoplaceSpecification.control).
     *
     * If true, normal frequency/size/richness (`value=1`) are used in that case. Otherwise it is treated as if 'none' were selected.
     */
    default_enabled?: boolean;
    /**
     * Force of the placed entity. Can be a custom force name. Only relevant for {@link EntityWithOwnerPrototype | prototype:EntityWithOwnerPrototype}.
     */
    force?: 'enemy' | 'player' | 'neutral' | string;
    /**
     * A map of expression name to expression. Used by `probability_expression` and `richness_expression`.
     *
     * Local expressions are meant to store data locally similar to local variables in Lua. Their purpose is to hold noise expressions used multiple times in the named noise expression, or just to tell the reader that the local expression has a specific purpose. Local expressions can access other local definitions and also function parameters, but recursive definitions aren't supported.
     */
    local_expressions?: Record<string, NoiseExpression>;
    /**
     * A map of function name to function. Used by `probability_expression` and `richness_expression`.
     *
     * Local functions serve the same purpose as local expressions - they aren't visible outside of the specific prototype and they have access to other local definitions.
     */
    local_functions?: Record<string, NoiseFunction>;
    /**
     * Order for placing the entity (has no effect when placing tiles). Entities whose order compares less are placed earlier (this influences placing multiple entities which collide with itself), from entities with equal order string only one with the highest probability is placed.
     */
    order?: Order;
    /**
     * For entities and decoratives, how many times to attempt to place on each tile. Probability and collisions are taken into account each attempt.
     */
    placement_density?: uint32;
    /**
     * Provides a noise expression that will be evaluated at every point on the map to determine probability.
     */
    probability_expression: NoiseExpression;
    /**
     * If specified, provides a noise expression that will be evaluated to determine richness. Otherwise, `probability_expression` will be used instead.
     */
    richness_expression?: NoiseExpression;
    /**
     * Restricts tiles or tile transitions the entity can appear on.
     */
    tile_restriction?: TileIDRestriction[];
}
/**
 * The abstract base of all {@link AttackParameters | prototype:AttackParameters}.
 */
interface BaseAttackParameters {
    /**
     * Used in tooltips to set the tooltip category. It is also used to get the locale keys for activation instructions and speed of the action for the tooltip.
     *
     * For example, an activation_type of "throw" will result in the tooltip category "thrown" and the tooltip locale keys "gui.instruction-to-throw" and "description.throwing-speed".
     */
    activation_type?: 'shoot' | 'throw' | 'consume' | 'activate';
    /**
     * Mandatory if `ammo_category` is not defined.
     */
    ammo_categories?: AmmoCategoryID[];
    /**
     * Mandatory if `ammo_categories` is not defined.
     */
    ammo_category?: AmmoCategoryID;
    /**
     * Must be greater than or equal to `0`.
     */
    ammo_consumption_modifier?: float;
    /**
     * Can be mandatory.
     */
    ammo_type?: AmmoType;
    animation?: RotatedAnimation;
    /**
     * Number of ticks in which it will be possible to shoot again. If < 1, multiple shots can be performed in one tick.
     */
    cooldown: float;
    /**
     * Must be between `0` and `1`.
     */
    cooldown_deviation?: float;
    /**
     * Played during the attack.
     */
    cyclic_sound?: CyclicSound;
    damage_modifier?: float;
    /**
     * Used when searching for the nearest enemy, when this is > 0, enemies that aren't burning are preferred over burning enemies. Definition of "burning" for this: Entity has sticker attached to it, and the sticker has a {@link spread_fire_entity | prototype:StickerPrototype::spread_fire_entity} set.
     */
    fire_penalty?: float;
    /**
     * A higher penalty will discourage turrets from targeting units with higher health ratio. A negative penalty will encourage turrets to target units with higher health ratio.
     */
    health_penalty?: float;
    /**
     * Setting this to anything but zero causes projectiles to aim for the predicted location based on enemy movement instead of the current enemy location. If set, this property adds a flat number of ticks atop `lead_target_for_projectile_speed` that the shooter must lead.
     */
    lead_target_for_projectile_delay?: uint32;
    /**
     * Setting this to anything but zero causes homing projectiles to aim for the predicted location based on enemy movement instead of the current enemy location. If set, this property specifies the distance travelled per tick of the fired projectile.
     * @example ```
    -- this is same as particle horizontal speed of flamethrower fire stream
    lead_target_for_projectile_speed = 0.2* 0.75 * 1.5
    ```
     */
    lead_target_for_projectile_speed?: float;
    /**
     * If less than `range`, the entity will choose a random distance between `range` and `min_attack_distance` and attack from that distance.
     */
    min_attack_distance?: float;
    /**
     * The minimum distance (in tiles) between an entity and target. If a unit's target is less than this, the unit will attempt to move away before attacking. A {@link flamethrower turret | https://wiki.factorio.com/Flamethrower_turret} does not move, but has a minimum range. Less than this, it is unable to target an enemy.
     */
    min_range?: float;
    movement_slow_down_cooldown?: float;
    movement_slow_down_factor?: double;
    /**
     * Before an entity can attack, the distance (in tiles) between the entity and target must be less than or equal to this.
     */
    range: float;
    range_mode?: RangeMode;
    /**
     * A higher penalty will discourage turrets from targeting units that would take longer to turn to face.
     */
    rotate_penalty?: float;
    /**
     * Played once at the start of the attack if these are {@link ProjectileAttackParameters | prototype:ProjectileAttackParameters}.
     */
    sound?: LayeredSound;
    /**
     * A higher penalty will discourage turrets from targeting asteroids that are threatening. A negative penalty will encourage turrets to target threatening asteroids.
     */
    threatening_asteroid_penalty?: float;
    /**
     * Projectile will be creation position and orientation will be collinear with shooter and target (unless offset projectile center is specified). Used for railgun turrets to avoid unexpected friendly fire incidents.
     */
    true_collinear_ejection?: boolean;
    /**
     * If this is <= 0, it is set to 1. Arc from 0 to 1, so for example 0.25 is 90°. Used by the {@link flamethrower turret | https://wiki.factorio.com/Flamethrower_turret} in the base game. Arcs greater than 0.5 but less than 1 will be clamped to 0.5 as targeting in arcs larger than half circle is {@link not implemented | https://forums.factorio.com/94654}.
     */
    turn_range?: float;
    use_shooter_direction?: boolean;
    /**
     * Number of ticks it takes for the weapon to actually shoot after the order for shooting has been made. This also allows to "adjust" the shooting animation to the effect of shooting.
     *
     * {@link CapsuleActions | prototype:CapsuleAction} cannot have attack parameters with non-zero warmup.
     */
    warmup?: uint32;
}
/**
 * The abstract base of all {@link EnergySources | prototype:EnergySource}. Specifies the way an entity gets its energy.
 */
interface BaseEnergySource {
    /**
     * The pollution an entity emits per minute at full energy consumption. This is exactly the value that is shown in the entity tooltip.
     */
    emissions_per_minute?: Record<AirbornePollutantID, double>;
    /**
     * Whether to render the "no network" icon if the entity is not connected to an electric network.
     */
    render_no_network_icon?: boolean;
    /**
     * Whether to render the "no power" icon if the entity is low on power. Also applies to the "no fuel" icon when using burner energy sources.
     */
    render_no_power_icon?: boolean;
}
/**
 * The abstract base of all {@link Modifiers | prototype:Modifier}.
 */
interface BaseModifier {
    hidden?: boolean;
    /**
     * Path to the icon file.
     *
     * Only loaded if `icons` is not defined.
     */
    icon?: FileName;
    /**
     * The size of the square icon, in pixels. E.g. `32` for a 32px by 32px icon. Must be larger than `0`.
     *
     * Only loaded if `icons` is not defined.
     */
    icon_size?: SpriteSizeType;
    /**
     * Can't be an empty array.
     */
    icons?: IconData[];
}
interface BasePumpWagonConnectionAnimations {
    input?: BasePumpWagonConnectionAnimations4Way;
    output?: BasePumpWagonConnectionAnimations4Way;
}
interface BasePumpWagonConnectionAnimations4Way {
    east: Animation;
    north: Animation;
    south: Animation;
    west: Animation;
}
/**
 * The abstract base of all {@link StyleSpecifications | prototype:StyleSpecification}.
 * @example ```
-- Adding a custom frame_style-type style via GuiStyle
data.raw["gui-style"]["default"]["custom_style_for_a_frame"] =
{
  type = "frame_style",
  parent = "frame",
  use_header_filler = false,
  drag_by_title = false
}
```
 */
interface BaseStyleSpecification {
    bottom_margin?: int16;
    bottom_padding?: int16;
    /**
     * Name of a custom GUI effect, which are hard-coded in the game's engine. Only has one option currently.
     */
    effect?: 'compilatron-hologram';
    effect_opacity?: float;
    /**
     * Sets `minimal_height`, `maximal_height` and `natural_height` to the same value.
     */
    height?: uint32;
    horizontal_align?: HorizontalAlign;
    horizontally_squashable?: StretchRule;
    horizontally_stretchable?: StretchRule;
    ignored_by_search?: boolean;
    left_margin?: int16;
    left_padding?: int16;
    /**
     * Sets `top_margin`, `right_margin`, `bottom_margin` and `left_margin` to the same value.
     */
    margin?: int16;
    /**
     * Maximal height ensures that the widget will never be bigger than than that size. It can't be stretched to be bigger.
     */
    maximal_height?: uint32;
    /**
     * Maximal width ensures that the widget will never be bigger than than that size. It can't be stretched to be bigger.
     */
    maximal_width?: uint32;
    /**
     * Minimal height ensures that the widget will never be smaller than than that size. It can't be squashed to be smaller.
     */
    minimal_height?: uint32;
    /**
     * Minimal width ensures that the widget will never be smaller than than that size. It can't be squashed to be smaller.
     */
    minimal_width?: uint32;
    /**
     * Natural height specifies the height of the element tries to have, but it can still be squashed/stretched to have a different size.
     */
    natural_height?: uint32;
    /**
     * If this is a tuple, the first member sets `natural_width` and the second sets `natural_height`. Otherwise, both `natural_width` and `natural_height` are set to the same value.
     */
    natural_size?: uint32 | [
        uint32,
        uint32
    ];
    /**
     * Natural width specifies the width of the element tries to have, but it can still be squashed/stretched to have a different size.
     */
    natural_width?: uint32;
    never_hide_by_search?: boolean;
    /**
     * Sets `top_padding`, `right_padding`, `bottom_padding` and `left_padding` to the same value.
     */
    padding?: int16;
    /**
     * Name of a {@link StyleSpecification | prototype:StyleSpecification}. This style inherits all property values from its parent.
     *
     * Styles without a parent property default to the root style for their type. The exception to this are the root styles themselves, as they cannot have a parent set. Due to this, for root styles, some style properties are mandatory and behavior may be unexpected, such as an element not showing up because its size defaults to `0`.
     */
    parent?: string;
    right_margin?: int16;
    right_padding?: int16;
    /**
     * If this is a tuple, the first member sets `width`, and the second sets `height`. Otherwise, both `width` and `height` are set to the same value.
     */
    size?: uint32 | [
        uint32,
        uint32
    ];
    tooltip?: LocalisedString;
    top_margin?: int16;
    top_padding?: int16;
    vertical_align?: VerticalAlign;
    vertically_squashable?: StretchRule;
    vertically_stretchable?: StretchRule;
    /**
     * Sets `minimal_width`, `maximal_width` and `natural_width` to the same value.
     */
    width?: uint32;
}
interface BeaconDistributionModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'beacon-distribution';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface BeaconGraphicsSet {
    animation_layer?: RenderLayer;
    animation_list?: AnimationElement[];
    animation_progress?: float;
    /**
     * Which tint set in {@link ModulePrototype::beacon_tint | prototype:ModulePrototype::beacon_tint} should be applied to elements of the `animation_list`, if any.
     */
    apply_module_tint?: ModuleTint;
    base_layer?: RenderLayer;
    draw_animation_when_idle?: boolean;
    draw_light_when_idle?: boolean;
    frozen_patch?: Sprite;
    light?: LightDefinition;
    module_icons_suppressed?: boolean;
    module_tint_mode?: 'single-module' | 'mix';
    /**
     * The visualisations available for displaying the modules in the beacon. The visualisation is chosen based on art style, see {@link BeaconModuleVisualizations::art_style | prototype:BeaconModuleVisualizations::art_style} and {@link ModulePrototype::art_style | prototype:ModulePrototype::art_style}.
     */
    module_visualisations?: BeaconModuleVisualizations[];
    no_modules_tint?: Color;
    random_animation_offset?: boolean;
    reset_animation_when_frozen?: boolean;
    top_layer?: RenderLayer;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface BeaconModuleVisualization {
    /**
     * Which tint set in {@link ModulePrototype::beacon_tint | prototype:ModulePrototype::beacon_tint} should be applied to this, if any.
     */
    apply_module_tint?: ModuleTint;
    has_empty_slot?: boolean;
    pictures?: SpriteVariations;
    render_layer?: RenderLayer;
    /**
     * Used to determine render order for sprites with the same `render_layer` in the same position. Sprites with a higher `secondary_draw_order` are drawn on top.
     */
    secondary_draw_order?: int8;
}
interface BeaconModuleVisualizations {
    /**
     * The visualization is chosen based on the {@link ModulePrototype::art_style | prototype:ModulePrototype::art_style}, meaning if module art style equals beacon module visualization art style then this visualization is chosen. Vanilla uses `"vanilla"` here.
     */
    art_style: string;
    /**
     * The outer array contains the different slots, the inner array contains the different layers for those slots (with different tints etc). Example:
     * @example ```
    slots =
    {
      { --slot 1
        { --layer 1 of slot 1
          BeaconModuleVisualization data
        },
        { --layer 2 of slot 1
          BeaconModuleVisualization data
        }
      },
      { --slot 2
        { --layer 1 of slot 2
          BeaconModuleVisualization data
        },
        { --layer 2 of slot 2
          BeaconModuleVisualization data
        },
        { --layer 3 of slot 2
          BeaconModuleVisualization data
        }
      }
    }
    ```
     */
    slots?: BeaconModuleVisualization[][];
    tier_offset?: int32;
    use_for_empty_slots?: boolean;
}
interface BeaconVisualizationTints {
    primary?: Color;
    quaternary?: Color;
    secondary?: Color;
    tertiary?: Color;
}
interface BeamAnimationSet {
    /**
     * Body segment of the beam.
     */
    body?: AnimationVariations;
    /**
     * End point of the beam.
     */
    ending?: Animation;
    /**
     * Head segment of the beam.
     */
    head?: Animation;
    render_layer?: RenderLayer;
    /**
     * Start point of the beam.
     */
    start?: Animation;
    /**
     * Tail segment of the beam.
     */
    tail?: Animation;
}
interface BeamAttackParameters extends BaseAttackParameters {
    source_direction_count?: uint32;
    source_offset?: Vector;
    type: 'beam';
}
interface BeamGraphicsSet {
    beam?: BeamAnimationSet;
    /**
     * Must be larger than 0.
     */
    desired_segment_length?: float;
    ground?: BeamAnimationSet;
    random_end_animation_rotation?: boolean;
    randomize_animation_per_segment?: boolean;
    transparent_start_end_animations?: boolean;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface BeamTriggerDelivery extends TriggerDeliveryItem {
    add_to_shooter?: boolean;
    /**
     * Name of a {@link BeamPrototype | prototype:BeamPrototype}.
     */
    beam: EntityID;
    destroy_with_source_or_target?: boolean;
    duration?: uint32;
    max_length?: uint32;
    source_offset?: Vector;
    type: 'beam';
}
interface BeltReaderLayer {
    render_layer?: RenderLayer;
    /**
     * Must have a `frame_count` of `4`, one for each direction.
     */
    sprites: RotatedAnimation;
}
interface BeltStackSizeBonusModifier extends SimpleModifier {
    type: 'belt-stack-size-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface BeltTraverseTipTrigger extends CountBasedTipTrigger {
    type: 'belt-traverse';
}
/**
 * Determines how sprites/animations should blend with the background. The possible values are listed below.
 *
 * Note that in most of Factorio it is assumed colors are in alpha pre-multiplied format, see {@link FFF #172 - Blending and Rendering | https://www.factorio.com/blog/post/fff-172}. Sprites get pre-multiplied when loaded, unless `premul_alpha` is set to `false` on the sprite/animation itself. Since generating mipmaps doesn't respect `premul_alpha`, lower mipmap levels will be in pre-multiplied format regardless.
 */
type BlendMode = /**
 * The result color is determined with the following formula: `Result = Active_RGB + Background_RGB * ( 1 - Active_Alpha )`. Note that this is alpha blending with an assumption that `Active_RGB` is already pre-multiplied with `Active_Alpha`.
 */
'normal' | /**
 * The result color is determined with the following formula: `Result = Active_RGB + Background_RGB`
 */
'additive' | /**
 * The result color is determined with the following formula: `Result = Active_RGB * ( 1 - Background_RGB ) + Background_RGB`
 */
'additive-soft' | /**
 * The result color is determined with the following formula: `Result = Active_RGB * Background_RGB`
 */
'multiplicative' | /**
 * The result color is determined with the following formula: `Result = Active_RGB * Background_RGB * Active_Alpha + Background_RGB * ( 1 - Active_Alpha )`
 */
'multiplicative-with-alpha' | /**
 * The result color is determined with the following formula: `Result = Active_RGBA or Background_RGBA`
 */
'overwrite';
interface BoilerPictureSet {
    east: BoilerPictures;
    north: BoilerPictures;
    south: BoilerPictures;
    west: BoilerPictures;
}
interface BoilerPictures {
    /**
     * Animation that is drawn on top of the `structure` when `burning_cooldown` is larger than 1. The animation alpha can be controlled by the energy source light intensity, depending on `fire_flicker_enabled`.
     *
     * The secondary draw order of this is higher than the secondary draw order of `fire_glow`, so this is drawn above `fire_glow`.
     */
    fire?: Animation;
    /**
     * Animation that is drawn on top of the `structure` when `burning_cooldown` is larger than 1. The animation alpha can be controlled by the energy source light intensity, depending on `fire_glow_flicker_enabled`.
     *
     * The secondary draw order of this is lower than the secondary draw order of `fire`, so this is drawn below `fire`.
     */
    fire_glow?: Animation;
    /**
     * Drawn above the `structure`, in the "higher-object-under" {@link RenderLayer | prototype:RenderLayer}. May be useful to correct problems with neighboring pipes overlapping the structure graphics.
     */
    patch?: Sprite;
    structure: Animation;
}
interface BonusUtilityConstants {
    artillery_range: string;
    beacon_distribution: string;
    bulk_inserter: string;
    character: string;
    follower_robots: string;
    inserter: string;
    mining_productivity: string;
    research_speed: string;
    stack_inserter: string;
    train_braking_force: string;
    turret_attack: string;
    worker_robots: string;
}
interface BoolModifier extends BaseModifier {
    /**
     * The state this modifier will be in upon researching.
     */
    modifier: boolean;
}
interface BorderImageSet {
    border_width?: int32;
    bottom_end?: Sprite;
    bottom_left_corner?: Sprite;
    bottom_right_corner?: Sprite;
    bottom_t?: Sprite;
    cross?: Sprite;
    horizontal_line?: Sprite;
    left_end?: Sprite;
    left_t?: Sprite;
    right_end?: Sprite;
    right_t?: Sprite;
    scale?: double;
    top_end?: Sprite;
    top_left_coner?: Sprite;
    top_right_corner?: Sprite;
    top_t?: Sprite;
    vertical_line?: Sprite;
}
/**
 * BoundingBoxes are typically centered around the position of an entity.
 *
 * BoundingBoxes are usually specified with the short-hand notation of passing an array of exactly 2 or 3 items.
 *
 * The first tuple item is left_top, the second tuple item is right_bottom. The third tuple item is a {@link float | prototype:float} that represents the orientation.
 *
 * Positive x goes towards east, positive y goes towards south. This means that the upper-left point is the least dimension in x and y, and lower-right is the greatest.
 * @example ```
{{-0.4, -0.4}, {0.4, 0.4}}
```
 * @example ```
-- long definition
{left_top = {x = -2, y = -3}, right_bottom = {x = 5, y = 8}}
```
 */
type BoundingBox = {
    left_top: MapPosition;
    orientation?: RealOrientation;
    right_bottom: MapPosition;
} | [
    MapPosition,
    MapPosition
] | [
    MapPosition,
    MapPosition,
    RealOrientation
];
/**
 * A cursor box, for use in {@link UtilitySprites | prototype:UtilitySprites}.
 */
interface BoxSpecification {
    /**
     * Whether this is a complete box or just the top left corner. If this is true, `side_length` and `side_height` must be present. Otherwise `max_side_length` must be present.
     */
    is_whole_box?: boolean;
    /**
     * Only loaded, and mandatory if `is_whole_box` is `false`.
     */
    max_side_length?: double;
    /**
     * Only loaded, and mandatory if `is_whole_box` is `true`.
     */
    side_height?: double;
    /**
     * Only loaded, and mandatory if `is_whole_box` is `true`.
     */
    side_length?: double;
    sprite: Sprite;
}
interface BuildEntityByRobotTipTrigger extends CountBasedTipTrigger {
    type: 'build-entity-by-robot';
}
interface BuildEntityTechnologyTrigger {
    entity: EntityIDFilter;
    type: 'build-entity';
}
interface BuildEntityTipTrigger extends CountBasedTipTrigger {
    build_by_dragging?: boolean;
    build_in_line?: boolean;
    /**
     * Building is considered consecutive when the built entity is the same as the last built entity.
     */
    consecutive?: boolean;
    entity?: EntityID;
    linear_power_pole_line?: boolean;
    match_type_only?: boolean;
    quality?: QualityID;
    type: 'build-entity';
}
type BuildMode = 'normal' | 'forced' | 'superforced';
interface BuildPreviewTintSet {
    /**
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * Defaults to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints} when used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}.
     */
    buildable?: Color;
    /**
     * Used when the player is too far away to build manually.
     *
     * Defaults to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints} when used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}.
     */
    buildable_too_far?: Color;
    /**
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * Defaults to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints} when used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}.
     */
    ignorable?: Color;
    /**
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * Defaults to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints} when used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}.
     */
    not_buildable?: Color;
}
/**
 * Tints of the cursor building preview, based on whether the preview can be built.
 */
interface BuildPreviewTints {
    /**
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * When used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}, the properties that are not given default to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     */
    entity?: BuildPreviewTintSet;
    /**
     * Colors of blueprint entities when previewed in the map view.
     *
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * When used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}, the properties that are not given default to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     */
    entity_chart?: BuildPreviewTintSet;
    /**
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * When used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}, the properties that are not given default to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     */
    tile?: BuildPreviewTintSet;
    /**
     * Colors of blueprint tiles when previewed in the map view.
     *
     * Mandatory in {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     *
     * When used in {@link BlueprintItemPrototype::build_preview_tints | prototype:BlueprintItemPrototype::build_preview_tints}, the properties that are not given default to the value from {@link UtilityConstants::build_preview_tints | prototype:UtilityConstants::build_preview_tints}.
     */
    tile_chart?: BuildPreviewTintSet;
}
interface BulkInserterCapacityBonusModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'bulk-inserter-capacity-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface BurnerEnergySource extends BaseEnergySource {
    /**
     * If this burner attempts to auto-refill fuel from the owner character, car, spider vehicle, cargo wagon, or artillery wagon.
     */
    auto_refuel?: boolean;
    burner_usage?: BurnerUsageID;
    burnt_inventory_size?: ItemStackIndex;
    /**
     * `1` means 100% effectivity. Must be greater than `0`. Multiplier of the energy output.
     */
    effectivity?: double;
    /**
     * The energy source can be used with fuel from these {@link fuel categories | prototype:FuelCategory}.
     */
    fuel_categories?: FuelCategoryID[];
    fuel_inventory_size: ItemStackIndex;
    /**
     * When set, items consumed and produced by this burner will not appear in item production statistics.
     */
    hide_from_stats?: boolean;
    initial_fuel?: ItemID;
    initial_fuel_percent?: double;
    light_flicker?: LightFlickeringDefinition;
    smoke?: SmokeSource[];
    type: 'burner';
}
/**
 * The name of a {@link BurnerUsagePrototype | prototype:BurnerUsagePrototype}.
 * @example ```
"fuel"
```
 * @example ```
"food"
```
 */
type BurnerUsageID = string;
/**
 * Root style: `"button"`
 */
interface ButtonStyleSpecificationBase extends StyleWithClickableGraphicalSetSpecification {
    /**
     * Required on the root style.
     */
    clicked_font_color?: Color;
    clicked_vertical_offset?: uint32;
    /**
     * Required on the root style.
     */
    default_font_color?: Color;
    /**
     * Required on the root style.
     */
    disabled_font_color?: Color;
    draw_grayscale_picture?: boolean;
    draw_shadow_under_picture?: boolean;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    hovered_font_color?: Color;
    icon_horizontal_align?: HorizontalAlign;
    invert_colors_of_picture_when_disabled?: boolean;
    invert_colors_of_picture_when_hovered_or_toggled?: boolean;
    /**
     * Required on the root style.
     */
    pie_progress_color?: Color;
    /**
     * Required on the root style.
     */
    selected_clicked_font_color?: Color;
    /**
     * Required on the root style.
     */
    selected_font_color?: Color;
    /**
     * Required on the root style.
     */
    selected_hovered_font_color?: Color;
    /**
     * Required on the root style.
     */
    strikethrough_color?: Color;
    type: string;
}
interface CameraEffectTriggerEffectItem extends TriggerEffectItem {
    delay?: uint8;
    duration: uint8;
    ease_in_duration?: uint8;
    ease_out_duration?: uint8;
    full_strength_max_distance?: uint16;
    max_distance?: uint16;
    strength?: float;
    type: 'camera-effect';
}
/**
 * Root style: `"camera"`
 */
interface CameraStyleSpecification extends EmptyWidgetStyleSpecificationBase {
    type: 'camera_style';
}
/**
 * Loaded as one of the capsule actions, based on the value of the `type` key.
 */
type CapsuleAction = /**
 * Loaded when the `type` is `"throw"`.
 */
ThrowCapsuleAction | /**
 * Loaded when the `type` is `"equipment-remote"`.
 */
ActivateEquipmentCapsuleAction | /**
 * Loaded when the `type` is `"use-on-self"`.
 */
UseOnSelfCapsuleAction | /**
 * Loaded when the `type` is `"destroy-cliffs"`.
 */
DestroyCliffsCapsuleAction | /**
 * Loaded when the `type` is `"artillery-remote"`.
 */
ArtilleryRemoteCapsuleAction;
interface CaptureSpawnerTechnologyTrigger {
    entity?: EntityID;
    type: 'capture-spawner';
}
interface CargoBayConnectableGraphicsSet {
    animation?: Animation;
    animation_render_layer?: RenderLayer;
    connections?: CargoBayConnections;
    picture?: LayeredSprite4Way;
    /**
     * Only loaded if this graphics set is used in a property called `graphics_set`, refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface CargoBayConnections {
    bridge_crossing?: LayeredSpriteVariations;
    bridge_horizontal_narrow?: LayeredSpriteVariations;
    bridge_horizontal_wide?: LayeredSpriteVariations;
    bridge_vertical_narrow?: LayeredSpriteVariations;
    bridge_vertical_wide?: LayeredSpriteVariations;
    /**
     * An array of LayeredSpriteVariations groups. One tile can have a maximum of two groups. A group is selected based on tile position and a random variation is picked from that group. This allows having interleaved variations and makes sure the same variation isn't picked for surrounding tiles.
     *
     * Supports at most 255 items.
     */
    tileset?: LayeredSpriteVariations[][];
    /**
     * A mapping from a bitmask index to a tileset index. A bitmask index mapped to 0 won't be drawn.
     *
     * Tile bitmask uses 8 bits. Bits are assigned from the top-left corner and going clockwise (top-left tile has bit 0 and right tile has bit 7).
     *
     * Mandatory if `tileset` is defined.
     */
    tileset_mapping?: LuaTable<uint8, uint8 | uint8[]>;
}
interface CargoHatchDefinition {
    busy_timeout_ticks?: uint32;
    /**
     * The {@link cargo pod | prototype:CargoPodPrototype} that this cargo hatch spawns when sending cargo.
     */
    cargo_unit_entity_to_spawn?: EntityID;
    /**
     * Cannot use `fade_ticks`.
     */
    closing_sound?: InterruptibleSound;
    /**
     * render layer for objects entering the hatch.
     */
    entering_render_layer?: RenderLayer;
    hatch_graphics?: Animation;
    hatch_opening_ticks?: uint32;
    /**
     * render layer for the hatch itself.
     */
    hatch_render_layer?: RenderLayer;
    /**
     * {@link ProcessionGraphic | prototype:ProcessionGraphic} index pointing to the {@link ProcessionGraphicCatalogue | prototype:ProcessionGraphicCatalogue} inside the current {@link SpaceLocationPrototype | prototype:SpaceLocationPrototype}.
     */
    illumination_graphic_index?: uint32;
    offset?: Vector;
    /**
     * Cannot use `fade_ticks`.
     */
    opening_sound?: InterruptibleSound;
    pod_shadow_offset?: Vector;
    /**
     * The {@link cargo pods | prototype:CargoPodPrototype} that this cargo hatch can receive.
     */
    receiving_cargo_units?: EntityID[];
    /**
     * y height relative to hatch position where the pod art gets clipped from sky to regular sorting layer.
     */
    sky_slice_height?: float;
    /**
     * y height relative to hatch position where the pod art gets cut off.
     */
    slice_height?: float;
    /**
     * y height relative to hatch position where the pod travels to during preparing and parking.
     */
    travel_height?: float;
}
interface CargoLandingPadLimitModifier extends SimpleModifier {
    type: 'cargo-landing-pad-count';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * A cargo station is any entity that has the capacity to send cargo units. In Space Age those are {@link RocketSiloPrototype | prototype:RocketSiloPrototype}, {@link SpacePlatformHubPrototype | prototype:SpacePlatformHubPrototype} and {@link CargoLandingPadPrototype | prototype:CargoLandingPadPrototype}. {@link Cargo bays | prototype:CargoBayPrototype} may provide additional cargo hatches to cargo stations which are cargo bay connectable.
 */
interface CargoStationParameters {
    /**
     * Big additional hatch that goes over the actual hatches.
     */
    giga_hatch_definitions?: GigaCargoHatchDefinition[];
    hatch_definitions?: CargoHatchDefinition[];
    /**
     * If set to false, this station will not accept incoming cargo units even if it has hatches that can. (can occur through linked cargo bays)
     */
    is_input_station?: boolean;
    /**
     * If set to false, this station will not dispatch cargo units even if it has hatches that can. (can occur through linked cargo bays)
     */
    is_output_station?: boolean;
    /**
     * Packed cargo units will wait for the full order to be completed. This is useful to save rockets in rocket silos when items trickle in slowly. The platform hub has immediate access to items so false is better to allow partial fulfillments.
     */
    prefer_packed_cargo_units?: boolean;
}
interface ChainTriggerDelivery extends TriggerDeliveryItem {
    chain: ActiveTriggerID;
    type: 'chain';
}
interface ChangeRecipeProductivityModifier extends BaseModifier {
    change: EffectValue;
    recipe: RecipeID;
    type: 'change-recipe-productivity';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface ChangeSurfaceTipTrigger extends CountBasedTipTrigger {
    surface: string;
    type: 'change-surface';
}
/**
 * The data for one variation of {@link character animations | prototype:CharacterPrototype::animations}.
 */
interface CharacterArmorAnimation {
    /**
     * The names of the armors this animation data is used for. Don't define this if you want the animations to be used for the player without armor.
     */
    armors?: ItemID[];
    /**
     * Will be clamped to range [0, 1000]. When the character is flying, each {@link SmokeSource | prototype:SmokeSource} in `smoke_in_air` will generate `extra_smoke_cycles_per_tile` * {@link SmokeSource::frequency | prototype:SmokeSource::frequency} additional smokes per tile moved.
     */
    extra_smoke_cycles_per_tile?: float;
    /**
     * flipped_shadow_running_with_gun must be nil or contain exactly 18 directions, so all of the combination of gun direction and moving direction can be covered. Some of these variations are used in reverse to save space. You can use the character animation in the base game for reference. `flipped_shadow_running_with_gun` has to have same frame count as `running_with_gun`.
     */
    flipped_shadow_running_with_gun?: RotatedAnimation;
    flying?: RotatedAnimation;
    /**
     * Must contain exactly 18 or 40 directions, so all of the combination of gun direction and moving direction can be covered. Some of these variations are used in reverse to save space. You can use the character animation in the base game for reference.
     */
    flying_with_gun?: RotatedAnimation;
    idle?: RotatedAnimation;
    idle_in_air?: RotatedAnimation;
    idle_with_gun: RotatedAnimation;
    idle_with_gun_in_air?: RotatedAnimation;
    landing?: RotatedAnimation;
    mining_with_tool: RotatedAnimation;
    /**
     * List of positions in the mining with tool animation when the mining sound and mining particles are created.
     *
     * Overrides {@link CharacterPrototype::mining_with_tool_particles_animation_positions | prototype:CharacterPrototype::mining_with_tool_particles_animation_positions} if defined.
     */
    mining_with_tool_particles_animation_positions?: float[];
    running?: RotatedAnimation;
    /**
     * Must contain exactly 18 or 40 directions, so all of the combination of gun direction and moving direction can be covered. Some of these variations are used in reverse to save space. You can use the character animation in the base game for reference.
     */
    running_with_gun: RotatedAnimation;
    /**
     * Will be clamped to range [0, 1000]. When the character is flying, each {@link SmokeSource | prototype:SmokeSource} in `smoke_in_air` will generate `smoke_cycles_per_tick` * {@link SmokeSource::frequency | prototype:SmokeSource::frequency} smokes per tick on average.
     */
    smoke_cycles_per_tick?: float;
    /**
     * Smoke generator for when in air.
     */
    smoke_in_air?: SmokeSource[];
    take_off?: RotatedAnimation;
}
interface CharacterBuildDistanceModifier extends SimpleModifier {
    type: 'character-build-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterCraftingSpeedModifier extends SimpleModifier {
    type: 'character-crafting-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterHealthBonusModifier extends SimpleModifier {
    type: 'character-health-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterInventorySlotsBonusModifier extends SimpleModifier {
    type: 'character-inventory-slots-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterItemDropDistanceModifier extends SimpleModifier {
    type: 'character-item-drop-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterItemPickupDistanceModifier extends SimpleModifier {
    type: 'character-item-pickup-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterLogisticRequestsModifier extends BoolModifier {
    type: 'character-logistic-requests';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterLogisticTrashSlotsModifier extends SimpleModifier {
    type: 'character-logistic-trash-slots';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterLootPickupDistanceModifier extends SimpleModifier {
    type: 'character-loot-pickup-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterMiningSpeedModifier extends SimpleModifier {
    type: 'character-mining-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterReachDistanceModifier extends SimpleModifier {
    type: 'character-reach-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterResourceReachDistanceModifier extends SimpleModifier {
    type: 'character-resource-reach-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CharacterRunningSpeedModifier extends SimpleModifier {
    type: 'character-running-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface ChargableGraphics {
    charge_animation?: Animation;
    charge_animation_is_looped?: boolean;
    charge_cooldown?: uint16;
    charge_light?: LightDefinition;
    discharge_animation?: Animation;
    discharge_cooldown?: uint16;
    discharge_light?: LightDefinition;
    picture?: Sprite;
}
interface ChartUtilityConstants {
    artillery_range_color: Color;
    blue_signal_color: Color;
    chart_construction_robot_color: Color;
    chart_deconstruct_active_color: Color;
    chart_deconstruct_tint: Color;
    chart_delivery_to_me_logistic_robot_color: Color;
    chart_logistic_robot_color: Color;
    chart_mobile_construction_robot_color: Color;
    chart_personal_construction_robot_color: Color;
    chart_player_circle_size: float;
    chart_train_stop_disabled_text_color: Color;
    chart_train_stop_full_text_color: Color;
    chart_train_stop_text_color: Color;
    circuit_network_member_color: Color;
    copper_wire_color: Color;
    /**
     * Defaults to `1.0`.
     */
    custom_tag_max_scale?: float;
    /**
     * Defaults to `1.0`.
     */
    custom_tag_scale?: float;
    custom_tag_selected_overlay_tint?: Color;
    /**
     * The strings are entity types.
     */
    default_color_by_type?: Record<string, Color>;
    default_enemy_color: Color;
    default_enemy_territory_color: Color;
    default_friendly_color: Color;
    /**
     * The strings are entity types.
     */
    default_friendly_color_by_type?: Record<string, Color>;
    disabled_switch_color: Color;
    electric_line_minimum_absolute_width: float;
    electric_line_width: float;
    electric_power_pole_color: Color;
    elevated_rail_color: Color;
    enabled_switch_color: Color;
    entity_ghost_color: Color;
    explosion_visualization_duration: MapTick;
    green_signal_color: Color;
    green_wire_color: Color;
    rail_color: Color;
    rail_ramp_color: Color;
    /**
     * Must be larger than 0. This number is multiplied by the crafting machine's {@link radius | runtime:LuaEntityPrototype::radius} to get the final recipe icon scale for the chart.
     */
    recipe_icon_scale: float;
    red_signal_color: Color;
    red_wire_color: Color;
    resource_outline_selection_color: Color;
    tile_ghost_color: Color;
    train_current_path_outline_color: Color;
    train_path_color: Color;
    train_preview_path_outline_color: Color;
    turret_range_color: Color;
    vehicle_inner_color: Color;
    vehicle_outer_color: Color;
    vehicle_outer_color_selected: Color;
    vehicle_wagon_connection_color: Color;
    yellow_signal_color: Color;
    zoom_threshold_to_draw_spider_path: double;
}
/**
 * Root style: `"checkbox"`
 */
interface CheckBoxStyleSpecification extends StyleWithClickableGraphicalSetSpecification {
    /**
     * Required on the root style.
     */
    checkmark?: Sprite;
    /**
     * Required on the root style.
     */
    disabled_checkmark?: Sprite;
    /**
     * Required on the root style.
     */
    disabled_font_color?: Color;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    font_color?: Color;
    /**
     * Required on the root style.
     */
    intermediate_mark?: Sprite;
    /**
     * Required on the root style.
     */
    text_padding?: uint32;
    type: 'checkbox_style';
}
interface CircuitConditionConnector {
    comparator?: ComparatorString;
    first?: SignalIDConnector;
    second?: SignalIDConnector | int32;
}
/**
 * Definition of a circuit connector.
 */
interface CircuitConnectorDefinition {
    /**
     * Defines how wires visually connect to this circuit connector.
     */
    points?: WireConnectionPoint;
    /**
     * The pictures displayed for circuit connector.
     */
    sprites?: CircuitConnectorSprites;
}
interface CircuitConnectorSprites {
    blue_led_light_offset?: Vector;
    /**
     * Drawn when the entity is connected to a circuit network or a logistic network.
     */
    connector_main?: Sprite;
    /**
     * Drawn when the entity is connected to a circuit network or a logistic network.
     */
    connector_shadow?: Sprite;
    led_blue: Sprite;
    led_blue_off?: Sprite;
    led_green: Sprite;
    led_light: LightDefinition;
    led_red: Sprite;
    red_green_led_light_offset?: Vector;
    render_layer?: RenderLayer;
    secondary_draw_order?: int8;
    /**
     * Drawn when the entity is connected to a circuit network.
     */
    wire_pins?: Sprite;
    /**
     * Drawn when the entity is connected to a circuit network.
     */
    wire_pins_shadow?: Sprite;
}
interface CircuitNetworkModifier extends BoolModifier {
    type: 'unlock-circuit-network';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CircularParticleCreationSpecification {
    center?: Vector;
    creation_distance?: double;
    creation_distance_orientation?: double;
    direction?: float;
    direction_deviation?: float;
    height?: float;
    height_deviation?: float;
    name: ParticleID;
    speed?: float;
    speed_deviation?: float;
    starting_frame_speed: float;
    starting_frame_speed_deviation?: float;
    use_source_position?: boolean;
    vertical_speed?: float;
    vertical_speed_deviation?: float;
}
type CircularProjectileCreationSpecification = [
    RealOrientation,
    Vector
][];
interface ClearCursorTipTrigger extends CountBasedTipTrigger {
    type: 'clear-cursor';
}
interface CliffDeconstructionEnabledModifier extends BoolModifier {
    type: 'cliff-deconstruction-enabled';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CliffPlacementSettings {
    /**
     * Elevation at which the first row of cliffs is placed. Can not be set from the map generation GUI.
     */
    cliff_elevation_0?: float;
    /**
     * Elevation difference between successive rows of cliffs. This is inversely proportional to 'frequency' in the map generation GUI. Specifically, when set from the GUI the value is `40 / frequency`.
     */
    cliff_elevation_interval?: float;
    /**
     * Smoothing makes cliffs straighter on rough elevation but makes placement inaccurate. 0 is no smoothing, 1 is full smoothing. Values outside of 0-1 are possible for specific effects but not recommended.
     */
    cliff_smoothing?: float;
    /**
     * Name of the {@link AutoplaceControl | prototype:AutoplaceControl}.
     */
    control?: AutoplaceControlID;
    /**
     * Name of the {@link CliffPrototype | prototype:CliffPrototype}.
     */
    name?: EntityID;
    /**
     * Corresponds to 'continuity' in the GUI. This value is not used directly, but is used by the 'cliffiness' noise expression, which in combination with elevation and the two cliff elevation properties drives cliff placement (cliffs are placed when elevation crosses the elevation contours defined by `cliff_elevation_0` and `cliff_elevation_interval` when 'cliffiness' is greater than `0.5`). The default 'cliffiness' expression interprets this value such that larger values result in longer unbroken walls of cliffs, and smaller values (between `0` and `1`) result in larger gaps in cliff walls.
     */
    richness?: float;
}
/**
 * Additional mask which dictates where in the world certain {@link ProcessionLayers | prototype:ProcessionLayer} are drawn. Origin determined by {@link EffectRelativeTo | prototype:EffectRelativeTo}.
 */
type CloudEffectStyle = /**
 * No mask.
 */
'none' | /**
 * Only show within a circular radius around origin.
 */
'euclidean' | /**
 * Only show within a square area around origin.
 */
'manhattan' | /**
 * Only show outside a circular radius around origin.
 */
'euclidean-outside' | /**
 * Only show outside a square area around origin.
 */
'manhattan-outside' | /**
 * Manhattan, but only along y axis. Useful when you want a layer to occlude screen regardless of width.
 */
'horizontal-stripe' | /**
 * Only show area covered by the 'effect_mask' texture.
 */
'texture' | /**
 * Show area covered by the 'effect_mask' texture and fill the rest of the screen.
 */
'texture-outside';
interface CloudsEffectProperties {
    additional_density_sample: CloudsTextureCoordinateTransformation;
    density?: float;
    density_at_night?: float;
    detail_exponent?: float;
    detail_factor?: float;
    detail_factor_at_night?: float;
    detail_noise_texture: EffectTexture;
    detail_sample_1: CloudsTextureCoordinateTransformation;
    detail_sample_2: CloudsTextureCoordinateTransformation;
    /**
     * When set to 0, detail textures are not being "morphed" to each other, but lerped with ratio 0.5 instead.
     */
    detail_sample_morph_duration?: uint32;
    movement_speed_multiplier?: float;
    opacity?: float;
    opacity_at_night?: float;
    scale?: float;
    shape_factor?: float;
    shape_noise_texture: EffectTexture;
    shape_warp_strength?: float;
    shape_warp_weight?: float;
    warp_sample_1: CloudsTextureCoordinateTransformation;
    warp_sample_2: CloudsTextureCoordinateTransformation;
    warped_shape_sample: CloudsTextureCoordinateTransformation;
}
interface CloudsTextureCoordinateTransformation {
    scale: float;
    wind_speed_factor?: float;
}
interface ClusterTriggerItem extends TriggerItem {
    /**
     * Must be at least `2`.
     */
    cluster_count: uint32;
    distance: float;
    distance_deviation?: float;
    type: 'cluster';
}
/**
 * The name of a {@link CollisionLayerPrototype | prototype:CollisionLayerPrototype}.
 * @example ```
"meltable"
```
 * @example ```
"floor"
```
 */
type CollisionLayerID = string;
/**
 * The base game provides common collision mask functions in a Lua file in the core {@link lualib | https://github.com/wube/factorio-data/blob/master/core/lualib/collision-mask-util.lua}.
 * @example ```
-- Most common collision mask of buildings:
collision_mask = {layers = {item = true, meltable = true, object = true, player = true, water_tile = true, is_object = true, is_lower_object = true}}
```
 */
interface CollisionMaskConnector {
    /**
     * Any prototype with this collision option will only be checked for collision with other prototype's collision masks if they are a tile.
     */
    colliding_with_tiles_only?: boolean;
    /**
     * Uses the prototypes position rather than its collision box when doing collision checks with tile prototypes. Allows the prototype to overlap colliding tiles up until its center point. This is only respected for character movement and cars driven by players.
     */
    consider_tile_transitions?: boolean;
    /**
     * Every key in the dictionary is the name of one {@link layer | prototype:CollisionLayerPrototype} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    layers: Record<CollisionLayerID, true>;
    /**
     * Any two entities that both have this option enabled on their prototype and have an identical collision mask layers list will not collide. Other collision mask options are not included in the identical layer list check. This does mean that two different prototypes with the same collision mask layers and this option enabled will not collide.
     */
    not_colliding_with_itself?: boolean;
}
/**
 * Table of red, green, blue, and alpha float values between 0 and 1. Alternatively, values can be from 0-255, they are interpreted as such if at least one value is `> 1`.
 *
 * Color allows the short-hand notation of passing an array of exactly 3 or 4 numbers. The array items are r, g, b and optionally a, in that order.
 *
 * The game usually expects colors to be in pre-multiplied form (color channels are pre-multiplied by alpha).
 * @example ```
color = {r=1, g=0, b=0, a=1} -- red, full opacity
color = {r=1} -- the same red, omitting default values
color = {1, 0, 0, 1} -- also the same red
color = {0, 0, 1} -- blue
color = {r=0, g=0.5, b=0, a=0.5} -- half transparency green
color = {} -- full opacity black
```
 */
type Color = {
    /**
     * alpha value (opacity)
     */
    a?: float;
    /**
     * blue value
     */
    b?: float;
    /**
     * green value
     */
    g?: float;
    /**
     * red value
     */
    r?: float;
} | [
    float,
    float,
    float
] | [
    float,
    float,
    float,
    float
];
interface ColorFilterData {
    localised_name: LocalisedString;
    /**
     * 4 arrays of 4-length float arrays, essentially a 4x4 matrix.
     */
    matrix: float[][];
    name: string;
}
interface ColorHintSpecification {
    text?: string;
    text_color?: Color;
}
/**
 * A lookup table (LUT) for the color which maps the original color to a position in the sprite where the replacement color is found. The file pointed to by the filename must be a sprite of size 256×16.
 * @example ```
"identity"
```
 * @example ```
"__core__/graphics/color_luts/frozen.png"
```
 */
type ColorLookupTable = FileName | 'identity';
interface ColumnAlignment {
    alignment: Alignment;
    /**
     * Column index.
     */
    column: uint32;
}
interface ColumnWidth extends ColumnWidthItem {
    /**
     * Column index.
     */
    column: uint32;
}
interface ColumnWidthItem {
    maximal_width?: int32;
    minimal_width?: int32;
    /**
     * Sets `minimal_width` and `maximal_width` to the same value.
     */
    width?: int32;
}
/**
 * A string that specifies how the inputs should be compared.
 */
type ComparatorString = /**
 * "equal to"
 */
'=' | /**
 * "greater than"
 */
'>' | /**
 * "lesser than"
 */
'<' | /**
 * "greater than or equal to"
 */
'≥' | /**
 * "greater than or equal to"
 */
'>=' | /**
 * "lesser than or equal to"
 */
'≤' | /**
 * "lesser than or equal to"
 */
'<=' | /**
 * "not equal to"
 */
'≠' | /**
 * "not equal to"
 */
'!=';
/**
 * Graphics for the heat pipe.
 */
interface ConnectableEntityGraphics {
    corner_left_down: SpriteVariations;
    corner_left_up: SpriteVariations;
    corner_right_down: SpriteVariations;
    corner_right_up: SpriteVariations;
    cross: SpriteVariations;
    ending_down: SpriteVariations;
    ending_left: SpriteVariations;
    ending_right: SpriteVariations;
    ending_up: SpriteVariations;
    single: SpriteVariations;
    straight_horizontal: SpriteVariations;
    straight_vertical: SpriteVariations;
    t_down: SpriteVariations;
    t_left: SpriteVariations;
    t_right: SpriteVariations;
    t_up: SpriteVariations;
}
/**
 * Defines which other inputs a {@link CustomInputPrototype | prototype:CustomInputPrototype} consumes.
 * @example ```
consuming = "none"
```
 */
type ConsumingType = /**
 * The associated script event will fire when satisfied and pass through to normal game events.
 */
'none' | /**
 * The associated script event will fire when satisfied and block game events that conflict with the key sequence. Actions that are processed regardless of game paused state cannot be blocked.
 */
'game-only';
type ControlPoint = {
    control: float;
    /**
     * Has to be in range (0.0, 100.0).
     */
    volume_percentage: float;
} | [
    float,
    float
];
interface CountBasedTipTrigger {
    count?: uint32;
}
/**
 * Clips the CoverGraphicProcessionLayer.
 */
interface CoverGraphicEffectData {
    /**
     * How much the pod's distance traveled moves the effect
     */
    distance_traveled_strength?: Vector;
    /**
     * How much the pod's position moves the effect
     */
    pod_movement_strength?: Vector;
    /**
     * Where the effect mask is centered.
     */
    relative_to?: EffectRelativeTo;
    style?: CloudEffectStyle;
}
/**
 * Draws a layer of cloud texture covering the screen. It can fade in an out based on opacity and using the picture mask as gradient of areas which fade in soon or later.
 *
 * There are two important concepts to understand:
 *
 * - `mask` refers to something like a depth texture. It is applied across the whole screen and determines how the entire graphic fades in and out.
 *
 * - `effect` in this context refers to clipping out portion of the cover graphic. It can use an effect_graphic. `is_cloud_effect_advanced` makes the `effect` modify opacity threshold of the `mask` rather than multiplying alpha.
 *
 * Additionally an area can be masked out by range or effect mask.
 */
interface CoverGraphicProcessionLayer {
    /**
     * Clips the graphic.
     */
    alt_effect?: CoverGraphicEffectData;
    /**
     * How much the pod's distance traveled moves the cloud coordinates
     */
    distance_traveled_strength?: Vector;
    /**
     * Clips the graphic.
     */
    effect?: CoverGraphicEffectData;
    /**
     * Used by certain effects.
     */
    effect_graphic?: ProcessionGraphic;
    /**
     * Default values if unspecified:
     *
     * - opacity : 1.0
     *
     * - rotation : 0.0
     *
     * - effect_scale_min : 0.0
     *
     * - effect_scale_max : 1.0
     *
     * - effect_shift : {0, 0}
     *
     * - alt_effect_scale_min : 0.0
     *
     * - alt_effect_scale_max : 1.0
     *
     * - alt_effect_shift : {0, 0}
     *
     * - offset : {0, 0}
     */
    frames: CoverGraphicProcessionLayerBezierControlPoint[];
    /**
     * Main texture of the layer.
     */
    graphic?: ProcessionGraphic;
    /**
     * Adds the final position value from given layer to this one.
     */
    inherit_from?: ProcessionLayerInheritanceGroupID;
    /**
     * Advanced cloud effect mask modifies the regular mask thresholds instead of being a flat multiplication of the resulting opacity.
     */
    is_cloud_effect_advanced?: boolean;
    /**
     * The texture and mask are interpreted as four smaller textures that are randomly tiled.
     */
    is_quad_texture?: boolean;
    /**
     * Opacity gradient of the layer.
     */
    mask_graphic?: ProcessionGraphic;
    /**
     * How much the pod's position moves the cloud coordinates
     */
    pod_movement_strength?: Vector;
    /**
     * The group this layer belongs to, for inheritance.
     */
    reference_group?: ProcessionLayerInheritanceGroupID;
    render_layer?: RenderLayer;
    /**
     * Add rotation of the pod to the cloud rotation.
     */
    rotate_with_pod?: boolean;
    secondary_draw_order?: int8;
    /**
     * Where the tiled texture is centered and rotated.
     */
    texture_relative_to?: EffectRelativeTo;
    type: 'cover-graphic';
    /**
     * Size the textures are scaled to in the world.
     */
    world_size?: Vector;
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface CoverGraphicProcessionLayerBezierControlPoint {
    /**
     * `alt_effect_scale_max` and `alt_effect_scale_max_t` interpolate a double smoothly over time.
     */
    alt_effect_scale_max?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    alt_effect_scale_max_t?: double;
    /**
     * `alt_effect_scale_min` and `alt_effect_scale_min_t` interpolate a double smoothly over time.
     */
    alt_effect_scale_min?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    alt_effect_scale_min_t?: double;
    /**
     * `alt_effect_shift` and `alt_effect_shift_t` interpolate a vector smoothly over time using `alt_effect_shift_rate` and `alt_effect_shift_rate_t` for a 0-1 rate curve.
     *
     * Vector value.
     */
    alt_effect_shift?: Vector;
    /**
     * Rate 0-1 value.
     */
    alt_effect_shift_rate?: double;
    /**
     * Rate tangent.
     */
    alt_effect_shift_rate_t?: double;
    /**
     * Vector tangent.
     */
    alt_effect_shift_t?: Vector;
    /**
     * `effect_scale_max` and `effect_scale_max_t` interpolate a double smoothly over time.
     */
    effect_scale_max?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    effect_scale_max_t?: double;
    /**
     * `effect_scale_min` and `effect_scale_min_t` interpolate a double smoothly over time.
     */
    effect_scale_min?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    effect_scale_min_t?: double;
    /**
     * `effect_shift` and `effect_shift_t` interpolate a vector smoothly over time using `effect_shift_rate` and `effect_shift_rate_t` for a 0-1 rate curve.
     *
     * Vector value.
     */
    effect_shift?: Vector;
    /**
     * Rate 0-1 value.
     */
    effect_shift_rate?: double;
    /**
     * Rate tangent.
     */
    effect_shift_rate_t?: double;
    /**
     * Vector tangent.
     */
    effect_shift_t?: Vector;
    /**
     * `offset` and `offset_t` interpolate a vector smoothly over time using `offset_rate` and `offset_rate_t` for a 0-1 rate curve.
     *
     * Vector value.
     */
    offset?: Vector;
    /**
     * Rate 0-1 value.
     */
    offset_rate?: double;
    /**
     * Rate tangent.
     */
    offset_rate_t?: double;
    /**
     * Vector tangent.
     */
    offset_t?: Vector;
    /**
     * `opacity` and `opacity_t` interpolate a double smoothly over time.
     */
    opacity?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    opacity_t?: double;
    /**
     * `rotation` and `rotation_t` interpolate a double smoothly over time.
     */
    rotation?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    rotation_t?: double;
    /**
     * Mandatory if `opacity` or `rotation` or `effect_scale_min` or `effect_scale_max` is defined.
     */
    timestamp?: MapTick;
}
interface CraftFluidTechnologyTrigger {
    amount?: double;
    fluid: FluidID;
    type: 'craft-fluid';
}
interface CraftItemTechnologyTrigger {
    count?: ItemCountType;
    item: ItemIDFilter;
    type: 'craft-item';
}
interface CraftItemTipTrigger extends CountBasedTipTrigger {
    /**
     * Can only be used when `event_type` is `"crafting-finished"`.
     */
    consecutive?: boolean;
    event_type: 'crafting-of-single-item-ordered' | 'crafting-of-multiple-items-ordered' | 'crafting-finished';
    item?: ItemID;
    type: 'craft-item';
}
interface CraftingMachineGraphicsSet extends WorkingVisualisations {
    animation_progress?: float;
    frozen_patch?: Sprite4Way;
    reset_animation_when_frozen?: boolean;
    /**
     * Only loaded if this graphics set is used in a property called `graphics_set`, refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface CranePart {
    allow_sprite_rotation?: boolean;
    dying_effect?: CranePartDyingEffect;
    extendable_length?: Vector3D;
    extendable_length_grappler?: Vector3D;
    is_contractible_by_cropping?: boolean;
    layer?: int8;
    name?: string;
    /**
     * Angle in radian, which is internally converted to a {@link RealOrientation | prototype:RealOrientation}.
     */
    orientation_shift?: float;
    relative_position?: Vector3D;
    relative_position_grappler?: Vector3D;
    /**
     * Only loaded if `sprite` is not defined.
     */
    rotated_sprite?: RotatedSprite;
    /**
     * Only loaded if `sprite_reflection` is not defined.
     */
    rotated_sprite_reflection?: RotatedSprite;
    /**
     * Only loaded if `sprite_shadow` is not defined.
     */
    rotated_sprite_shadow?: RotatedSprite;
    scale_to_fit_model?: boolean;
    should_scale_for_perspective?: boolean;
    snap_end?: float;
    snap_end_arm_extent_multiplier?: float;
    snap_start?: float;
    sprite?: Sprite;
    sprite_reflection?: Sprite;
    sprite_shadow?: Sprite;
    static_length?: Vector3D;
    static_length_grappler?: Vector3D;
}
interface CranePartDyingEffect {
    explosion?: ExplosionDefinition;
    explosion_linear_distance_step?: float;
    particle_effect_linear_distance_step?: float;
    particle_effects?: CreateParticleTriggerEffectItem | CreateParticleTriggerEffectItem[];
}
interface CraterPlacementDefinition {
    minimum_segments_to_place?: uint32;
    segment_probability?: float;
    segments: CraterSegment[];
}
interface CraterSegment {
    offset: Vector;
    orientation: float;
}
interface CreateAsteroidChunkEffectItem extends TriggerEffectItem {
    asteroid_name: AsteroidChunkID;
    offset_deviation?: BoundingBox;
    offsets?: Vector[];
    type: 'create-asteroid-chunk';
}
interface CreateDecorativesTriggerEffectItem extends TriggerEffectItem {
    apply_projection?: boolean;
    decorative: DecorativeID;
    radius_curve?: float;
    spawn_max: uint16;
    /**
     * Must be less than 24.
     */
    spawn_max_radius: float;
    spawn_min?: uint16;
    spawn_min_radius: float;
    spread_evenly?: boolean;
    type: 'create-decorative';
}
interface CreateEntityTriggerEffectItemBase extends TriggerEffectItem {
    abort_if_over_space?: boolean;
    /**
     * If true, creates the entity as a member of the enemy force. If the surface.no_enemies_mode is true, the entity will not be created.
     */
    as_enemy?: boolean;
    check_buildability?: boolean;
    /**
     * The name of the entity that should be created.
     */
    entity_name: EntityID;
    find_non_colliding_position?: boolean;
    /**
     * If true and `as_enemy` is true, allows the entity to be created even if the current surface.no_enemies_mode is true.
     */
    ignore_no_enemies_mode?: boolean;
    /**
     * Only loaded if `find_non_colliding_position` is defined.
     */
    non_colliding_fail_result?: Trigger;
    non_colliding_search_precision?: double;
    non_colliding_search_radius?: double;
    offset_deviation?: BoundingBox;
    /**
     * If multiple offsets are specified, multiple entities are created. The projectile of the {@link Distractor capsule | https://wiki.factorio.com/Distractor_capsule} uses this property to spawn three Distractors.
     */
    offsets?: Vector[];
    /**
     * Create the entity only when they are within a 200 tile range of any connected player.
     */
    only_when_visible?: boolean;
    /**
     * If `true`, colliding ghosts and corpses will not be removed by the creation of some entity types.
     */
    preserve_ghosts_and_corpses?: boolean;
    /**
     * The result entity will be protected from automated attacks of enemies.
     */
    protected?: boolean;
    /**
     * If `true`, `offsets` are rotated by the shooting direction of the target (e.g. when used in `source_effects` of an ammo), or by the orientation of the target entity if there is no shooting direction. An offset of `{0, -1}` then points one tile forward. The vertical component of the rotated offset is scaled by the projection constant (~0.7).
     */
    rotate_offsets?: boolean;
    show_details_in_tooltip?: boolean;
    show_in_tooltip?: boolean;
    /**
     * Entity creation will not occur if any tile matches the collision condition. Defaults to no collisions.
     */
    tile_collision_mask?: TileCollisionMaskConnector;
    /**
     * If `true`, the {@link on_trigger_created_entity | runtime:on_trigger_created_entity} event will be raised.
     */
    trigger_created_entity?: boolean;
    type: string;
}
interface CreateExplosionTriggerEffectItem extends CreateEntityTriggerEffectItemBase {
    cycle_while_moving?: boolean;
    inherit_movement_distance_from_projectile?: boolean;
    max_movement_distance?: float;
    max_movement_distance_deviation?: float;
    type: 'create-explosion';
}
interface CreateFireTriggerEffectItem extends CreateEntityTriggerEffectItemBase {
    initial_ground_flame_count?: uint8;
    type: 'create-fire';
}
interface CreateGhostOnEntityDeathModifier extends BoolModifier {
    type: 'create-ghost-on-entity-death';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface CreateParticleTriggerEffectItemBase extends TriggerEffectItem {
    apply_tile_tint?: ApplyTileTint;
    frame_speed?: float;
    frame_speed_deviation?: float;
    initial_height: float;
    initial_height_deviation?: float;
    initial_vertical_speed?: float;
    initial_vertical_speed_deviation?: float;
    movement_multiplier?: float;
    offset_deviation?: SimpleBoundingBox;
    offsets?: Vector[];
    /**
     * Create the particle only when they are within a 200 tile range of any connected player.
     */
    only_when_visible?: boolean;
    particle_name: ParticleID;
    rotate_offsets?: boolean;
    show_in_tooltip?: boolean;
    speed_from_center?: float;
    speed_from_center_deviation?: float;
    /**
     * Silently capped to a maximum of 100.
     */
    tail_length?: uint8;
    /**
     * Silently capped to a maximum of 100.
     */
    tail_length_deviation?: uint8;
    tail_width?: float;
    tile_collision_mask?: CollisionMaskConnector;
    /**
     * Only loaded if `apply_tile_tint` is not defined.
     */
    tint?: Color;
    type: string;
}
interface CreatePollutionTriggerEffectItem extends TriggerEffectItem {
    /**
     * This may be negative which will reduce pollution when run.
     */
    amount: double;
    /**
     * If not defined, and use_entity_from_trigger is false, the pollution does not show in statistics.
     */
    entity?: EntityID;
    type: 'create-pollution';
    /**
     * If not set, and entity is not set, the pollution does not show in statistics.
     */
    use_entity_from_trigger?: boolean;
}
interface CreateSmokeTriggerEffectItem extends CreateEntityTriggerEffectItemBase {
    initial_height?: float;
    speed?: Vector;
    speed_from_center?: float;
    speed_from_center_deviation?: float;
    speed_multiplier?: float;
    speed_multiplier_deviation?: float;
    starting_frame?: float;
    starting_frame_deviation?: float;
    type: 'create-smoke';
}
interface CreateSpacePlatformTechnologyTrigger {
    type: 'create-space-platform';
}
interface CreateStickerTriggerEffectItem extends TriggerEffectItem {
    show_in_tooltip?: boolean;
    /**
     * Name of a {@link StickerPrototype | prototype:StickerPrototype} that should be created.
     */
    sticker: EntityID;
    /**
     * If `true`, {@link on_trigger_created_entity | runtime:on_trigger_created_entity} will be triggered when the sticker is created.
     */
    trigger_created_entity?: boolean;
    type: 'create-sticker';
}
interface CreateTrivialSmokeEffectItem extends TriggerEffectItem {
    initial_height?: float;
    max_radius?: float;
    offset_deviation?: BoundingBox;
    offsets?: Vector[];
    only_when_visible?: boolean;
    smoke_name: TrivialSmokeID;
    speed?: Vector;
    speed_from_center?: float;
    speed_from_center_deviation?: float;
    speed_multiplier?: float;
    speed_multiplier_deviation?: float;
    starting_frame?: float;
    starting_frame_deviation?: float;
    type: 'create-trivial-smoke';
}
interface CursorBoxSpecification {
    blueprint_snap_rectangle: BoxSpecification[];
    copy: BoxSpecification[];
    electricity: BoxSpecification[];
    logistics: BoxSpecification[];
    multiplayer_selection: BoxSpecification[];
    not_allowed: BoxSpecification[];
    pair: BoxSpecification[];
    regular: BoxSpecification[];
    spidertron_remote_selected: BoxSpecification[];
    spidertron_remote_to_be_selected: BoxSpecification[];
    train_visualization: BoxSpecification[];
}
/**
 * One of the following values:
 */
type CursorBoxType = /**
 * The normal entity selection box. Yellow by default.
 */
'entity' | /**
 * The multiplayer entity selection box which gets tinted using {@link LuaPlayer::chat_color | runtime:LuaPlayer::chat_color}. White by default.
 */
'multiplayer-entity' | /**
 * The selection box used to specify electric poles an entity is connected to. Light blue by default.
 */
'electricity' | /**
 * The selection box used when doing entity copy-paste. Green by default.
 */
'copy' | /**
 * The selection box used when specifying colliding entities. Red by default.
 */
'not-allowed' | /**
 * Light blue by default.
 */
'pair' | /**
 * Light blue by default.
 */
'logistics' | /**
 * White by default.
 */
'train-visualization' | /**
 * Green by default.
 */
'blueprint-snap-rectangle' | 'spidertron-remote-selected' | 'spidertron-remote-to-be-selected';
/**
 * The name of an {@link CustomEventPrototype | prototype:CustomEventPrototype}.
 */
type CustomEventID = string;
/**
 * Allows to add extra description items to the tooltip.
 */
interface CustomTooltipField {
    name: LocalisedString;
    /**
     * Ordering within all description items (modded and un-modded). Items with smaller order values are shown above items with larger values.
     */
    order?: uint8;
    quality_header?: string;
    /**
     * Custom values per quality level. If a value is not provided for a specific quality, {@link CustomTooltipField::value | prototype:CustomTooltipField::value} will be used instead.
     */
    quality_values?: LuaTable<QualityID, LocalisedString>;
    show_in_factoriopedia?: boolean;
    show_in_tooltip?: boolean;
    value: LocalisedString;
}
/**
 * Used by {@link BaseAttackParameters | prototype:BaseAttackParameters} to play a sound during the attack.
 */
interface CyclicSound {
    /**
     * Played once at the beginning of the overall cyclic sound.
     */
    begin_sound?: Sound;
    /**
     * Played once when the overall cyclic sound is requested to end.
     */
    end_sound?: Sound;
    /**
     * Played repeatedly after the begin_sound was played.
     */
    middle_sound?: Sound;
}
interface DamageEntityTriggerEffectItem extends TriggerEffectItem {
    apply_damage_to_trees?: boolean;
    damage: DamageParameters;
    lower_damage_modifier?: float;
    lower_distance_threshold?: uint16;
    type: 'damage';
    upper_damage_modifier?: float;
    upper_distance_threshold?: uint16;
    use_substitute?: boolean;
    /**
     * If `true`, no corpse for killed entities will be created.
     */
    vaporize?: boolean;
}
/**
 * Used to specify what type of damage and how much damage something deals.
 */
interface DamageParameters {
    amount: float;
    /**
     * The type of damage. See {@link here | https://wiki.factorio.com/Data.raw#damage-type} for a list of built-in types, and {@link DamageType | prototype:DamageType} for creating custom types.
     */
    type: DamageTypeID;
}
interface DamageTileTriggerEffectItem extends TriggerEffectItem {
    damage: DamageParameters;
    radius?: float;
    type: 'damage-tile';
}
/**
 * @example ```
damage_type_filters = "fire"
```
 * @example ```
damage_type_filters = { "fire" } -- more damage types could be specified here
```
 * @example ```
damage_type_filters =
{
  whitelist = false, -- optional
  types = "fire"
}
```
 * @example ```
damage_type_filters =
{
  whitelist = false, -- optional
  types = { "fire" } -- more damage types could be specified here
}
```
 */
type DamageTypeFilters = {
    /**
     * The damage types to filter for.
     */
    types: DamageTypeID | DamageTypeID[];
    /**
     * Whether this is a whitelist or a blacklist of damage types. Defaults to being a blacklist.
     */
    whitelist?: boolean;
} | DamageTypeID | DamageTypeID[];
/**
 * The name of a {@link DamageType | prototype:DamageType}.
 * @example ```
"impact"
```
 * @example ```
"poison"
```
 */
type DamageTypeID = string;
/**
 * The data table is read by the game to load all prototypes.
 *
 * At the end of the prototype stage, the data table is loaded by the game engine and the format of the prototypes is validated. Any extra properties are ignored. See {@link Data Lifecycle | auxiliary:data-lifecycle} for more information.
 *
 * The data table and its properties are defined in Lua, so their source code can be viewed in {@link dataloader.lua | https://github.com/wube/factorio-data/blob/master/core/lualib/dataloader.lua}.
 */
interface Data {
    /**
     * The primary way to add prototypes to the data table.
     * @example ```
    local not_coal =
    {
      type = "item",
      name = "a-thing",
      icon = "__base__/graphics/icons/coal.png",
      icon_size = 64,
      stack_size = 2
    }
    local proto2 =
    {
      type = "fuel-category",
      name = "best-fuel"
    }
    data:extend({not_coal, proto2})
    ```
     */
    extend: DataExtendMethod;
    /**
     * Set by the game based on whether the demo or retail version is running. Should not be used by mods.
     */
    is_demo: boolean;
    /**
     * A dictionary of prototype types to values that themselves are dictionaries of prototype names to specific prototypes.
     *
     * This means that individual prototypes can be accessed with `local prototype = data.raw["prototype-type"]["internal-name"]`.
     * @example ```
    -- set the stack size of coal to be 1000
    data.raw["item"]["coal"].stack_size = 1000
    ```
     * @example ```
    -- get the max health of the wooden chest
    local health = data.raw["container"]["wooden-chest"].max_health
    ```
     */
    raw: Record<string, Record<string, AnyPrototype>>;
}
/**
 * The first member of the tuple states at which time of the day the LUT should be used. If the current game time is between two values defined in the color lookup that have different LUTs, the color is interpolated to create a smooth transition. (Sharp transition can be achieved by having the two values differing only by a small fraction.)
 *
 * If there is only one tuple, it means that the LUT will be used all the time, regardless of the value of the first member of the tuple.
 *
 * The second member of the tuple is a lookup table (LUT) for the color which maps the original color to a position in the sprite where the replacement color is found.
 * @example ```
color_lookup = {{1, "identity"}}
```
 * @example ```
color_lookup = {{0.5, "__core__/graphics/color_luts/nightvision.png"}}
```
 * @example ```
daytime_color_lookup =
{
  {0.25, "identity"},
  {0.45, "__core__/graphics/color_luts/night.png"},
  {0.55, "__core__/graphics/color_luts/night.png"},
  {0.75, "identity"},
}
```
 */
type DaytimeColorLookupTable = [
    double,
    ColorLookupTable
][];
interface DeconstructionTimeToLiveModifier extends SimpleModifier {
    type: 'deconstruction-time-to-live';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * The name of a {@link DecorativePrototype | prototype:DecorativePrototype}.
 * @example ```
"dark-mud-decal"
```
 * @example ```
"red-pita"
```
 */
type DecorativeID = string;
interface DelayedTriggerDelivery extends TriggerDeliveryItem {
    delayed_trigger: ActiveTriggerID;
    type: 'delayed';
}
/**
 * This trigger is considered fulfilled when the {@link TipsAndTricksItem::dependencies | prototype:TipsAndTricksItem::dependencies} are fulfilled.
 */
interface DependenciesMetTipTrigger {
    type: 'dependencies-met';
}
interface DestroyCliffsCapsuleAction {
    attack_parameters: AttackParameters;
    play_sound_on_failure?: boolean;
    radius: float;
    timeout?: uint32;
    type: 'destroy-cliffs';
    /**
     * Whether using the capsule consumes an item from the stack.
     */
    uses_stack?: boolean;
}
interface DestroyCliffsTriggerEffectItem extends TriggerEffectItem {
    /**
     * Entity created at cliff location when a cliff is destroyed.
     */
    explosion_at_cliff?: EntityID;
    /**
     * Entity created at trigger location every time trigger executes.
     */
    explosion_at_trigger?: EntityID;
    radius: float;
    type: 'destroy-cliffs';
}
interface DestroyDecorativesTriggerEffectItem extends TriggerEffectItem {
    /**
     * If `true`, only decoratives with a {@link DecorativePrototype::trigger_effect | prototype:DecorativePrototype::trigger_effect} will be destroyed.
     */
    decoratives_with_trigger_only?: boolean;
    from_render_layer?: RenderLayer;
    include_decals?: boolean;
    /**
     * Soft decoratives are those where {@link DecorativePrototype::grows_through_rail_path | prototype:DecorativePrototype::grows_through_rail_path} is `true`.
     */
    include_soft_decoratives?: boolean;
    invoke_decorative_trigger?: boolean;
    radius: float;
    to_render_layer?: RenderLayer;
    type: 'destroy-decoratives';
}
interface DifficultySettings {
    /**
     * Must be >= 0.01 and <= 100.
     */
    spoil_time_modifier?: double;
    /**
     * Must be >= 0.001 and <= 100000.
     */
    technology_price_multiplier?: double;
}
interface DirectTriggerItem extends TriggerItem {
    filter_enabled?: boolean;
    type: 'direct';
}
interface DirectionShift {
    east?: Vector;
    north?: Vector;
    south?: Vector;
    west?: Vector;
}
/**
 * One of the 16 directions, specified with a string.
 */
type DirectionString = 'north' | 'north_north_east' | 'north_east' | 'east_north_east' | 'east' | 'east_south_east' | 'south_east' | 'south_south_east' | 'south' | 'south_south_west' | 'south_west' | 'west_south_west' | 'west' | 'west_north_west' | 'north_west' | 'north_north_west';
/**
 * Root style: `"double_slider"`
 */
interface DoubleSliderStyleSpecification extends SliderStyleSpecificationBase {
    type: 'double_slider_style';
}
/**
 * Root style: `"dropdown"`
 */
interface DropDownStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    button_style?: ButtonStyleSpecification;
    /**
     * Required on the root style.
     */
    icon?: Sprite;
    /**
     * Required on the root style.
     */
    list_box_style?: ListBoxStyleSpecification;
    /**
     * Required on the root style.
     */
    opened_sound?: Sound;
    /**
     * Required on the root style.
     */
    selector_and_title_spacing?: int16;
    type: 'dropdown_style';
}
interface DropItemTipTrigger extends CountBasedTipTrigger {
    drop_into_entity?: boolean;
    type: 'drop-item';
}
interface EditorUtilityConstants {
    cliff_editor_remove_cliffs_color: Color;
    clone_editor_brush_cursor_preview_tint: Color;
    clone_editor_brush_destination_color: Color;
    clone_editor_brush_source_color: Color;
    clone_editor_brush_world_preview_tint: Color;
    clone_editor_copy_destination_allowed_color: Color;
    clone_editor_copy_destination_not_allowed_color: Color;
    clone_editor_copy_source_color: Color;
    decorative_editor_selection_preview_radius: uint8;
    decorative_editor_selection_preview_tint: Color;
    force_editor_select_area_color: Color;
    script_editor_drag_area_color: Color;
    script_editor_select_area_color: Color;
    tile_editor_area_selection_color: Color;
    tile_editor_selection_preview_radius: uint8;
    tile_editor_selection_preview_tint: Color;
}
/**
 * When applied to {@link modules | prototype:ModulePrototype}, the resulting effect is a sum of all module effects, multiplied through calculations: `(1 + sum module effects)`, or `(0 + sum)` for productivity.
 * @example ```
-- These are the effects of the vanilla Speed Module 3
{speed = 0.5, consumption = 0.7, quality = -0.025}
```
 */
interface Effect {
    /**
     * Multiplier to energy used during operation (not idle/drain use). The minimum possible sum defaults to -80% and can be changed through {@link EffectReceiver::consumption_limits | prototype:EffectReceiver::consumption_limits} on the machine.
     */
    consumption?: EffectValue;
    /**
     * Multiplier to the pollution factor of an entity's pollution during use. The minimum possible sum defaults to -80% and can be changed through {@link EffectReceiver::pollution_limits | prototype:EffectReceiver::pollution_limits} on the machine.
     */
    pollution?: EffectValue;
    /**
     * Multiplied against work completed, adds to the bonus results of operating. E.g. an extra crafted recipe or immediate research bonus. The minimum possible sum defaults to -80% and can be changed through {@link EffectReceiver::productivity_limits | prototype:EffectReceiver::productivity_limits} on the machine.
     */
    productivity?: EffectValue;
    /**
     * Adds a bonus chance to increase a product's quality. The minimum possible sum defaults to 0% and can be changed through {@link EffectReceiver::quality_limits | prototype:EffectReceiver::quality_limits} on the machine. If negative values are allowed on the effect receiver, the product's quality can be {@link decreased | prototype:QualityPrototype::previous_probability}.
     */
    quality?: EffectValue;
    /**
     * Modifier to crafting speed, research speed, etc. The minimum possible sum defaults to -80% and can be changed through {@link EffectReceiver::speed_limits | prototype:EffectReceiver::speed_limits} on the machine.
     */
    speed?: EffectValue;
}
interface EffectArrayTexture {
    /**
     * The path to the sprite file to use.
     */
    filename: FileName;
}
interface EffectReceiver {
    base_effect?: Effect;
    /**
     * Limits total consumption effect value.
     *
     * Low limit cannot be less than `-0.9999`. High limit cannot be greater than `1000`.
     */
    consumption_limits?: EffectValueRange;
    /**
     * Limits total pollution effect value.
     *
     * Low limit cannot be less than `-0.9999`. High limit cannot be greater than `1000`.
     */
    pollution_limits?: EffectValueRange;
    /**
     * Limits total productivity effect value. This limit is applied before any productivity gained from research is added. Afterwards, productivity is clamped again to be non-negative. For crafting machines, it is also clamped to {@link RecipePrototype::maximum_productivity | prototype:RecipePrototype::maximum_productivity}.
     *
     * Low limit cannot be less than `-0.9999`. High limit cannot be greater than `1000`.
     */
    productivity_limits?: EffectValueRange;
    /**
     * Limits total quality effect value.
     *
     * Low limit cannot be less than `-1000`. High limit cannot be greater than `1000`.
     */
    quality_limits?: EffectValueRange;
    /**
     * Limits total speed effect value.
     *
     * Low limit cannot be less than `-0.9999`. High limit cannot be greater than `1000`.
     */
    speed_limits?: EffectValueRange;
    uses_beacon_effects?: boolean;
    /**
     * Controls whether {@link LuaEntity::local_effect | runtime:LuaEntity::local_effect} affects this receiver.
     */
    uses_local_effects?: boolean;
    uses_module_effects?: boolean;
    /**
     * Controls whether {@link LuaSurface::global_effect | runtime:LuaSurface::global_effect} affects this receiver.
     */
    uses_surface_effects?: boolean;
}
/**
 * Identifies what {@link CloudEffectStyle | prototype:CloudEffectStyle} refers to.
 */
type EffectRelativeTo = /**
 * Refers to the ground position the pod entity is relative to.
 */
'ground-origin' | /**
 * Refers to the current position of pod playing the transition.
 */
'pod' | /**
 * Refers to the position where this transition started on tick 0. Useful as a blank slate to apply inherited offsets via {@link ProcessionLayerInheritanceGroup | prototype:ProcessionLayerInheritanceGroup}.
 */
'spawn-origin';
interface EffectTexture extends SpriteSource {
}
/**
 * A list of {@link module | prototype:ModulePrototype} effects, or just a single effect. Modules with other effects cannot be used on the machine. This means that both effects from modules and from surrounding beacons are restricted to the listed effects. If `allowed_effects` is an empty array, the machine cannot be affected by modules or beacons.
 * @example ```
-- Allow all module types
allowed_effects = {"speed", "productivity", "consumption", "pollution", "quality"}
```
 * @example ```
-- Allow only modules that affect speed
allowed_effects = "speed"
```
 */
type EffectTypeLimitation = (/**
 * Modules that increase or decrease the machine's speed.
 */
'speed' | /**
 * Modules that make the machine produce bonus items.
 */
'productivity' | /**
 * Modules that increase or decrease the machine's energy consumption.
 */
'consumption' | /**
 * Modules that make the machine produce more or less pollution.
 */
'pollution' | /**
 * Modules that provide a bonus chance to increase a product's quality.
 */
'quality') | (/**
 * Modules that increase or decrease the machine's speed.
 */
'speed' | /**
 * Modules that make the machine produce bonus items.
 */
'productivity' | /**
 * Modules that increase or decrease the machine's energy consumption.
 */
'consumption' | /**
 * Modules that make the machine produce more or less pollution.
 */
'pollution' | /**
 * Modules that provide a bonus chance to increase a product's quality.
 */
'quality')[];
/**
 * Precision is ignored beyond four decimals - `0.56789` results in `0.5678` and means 56.78% etc. Values can range from `-1000.0000` to `1000.0000`.
 */
type EffectValue = float;
interface EffectValueRange {
    high?: EffectValue;
    low?: EffectValue;
}
type EffectVariation = /**
 * Valid only when {@link expansion_shaders | prototype:FeatureFlags::expansion_shaders} feature flag is enabled.
 */
'lava' | /**
 * Valid only when {@link expansion_shaders | prototype:FeatureFlags::expansion_shaders} feature flag is enabled.
 */
'wetland-water' | /**
 * Valid only when {@link expansion_shaders | prototype:FeatureFlags::expansion_shaders} feature flag is enabled.
 */
'oil' | 'water';
/**
 * @example ```
energy_source = -- energy source of oil pumpjack
{
  type = "electric",
  emissions_per_minute = { pollution = 10 },
  usage_priority = "secondary-input"
}
```
 * @example ```
energy_source = -- energy source of accumulator
{
  type = "electric",
  buffer_capacity = "5MJ",
  usage_priority = "tertiary",
  input_flow_limit = "300kW",
  output_flow_limit = "300kW"
}
```
 * @example ```
energy_source = -- energy source of steam engine
{
  type = "electric",
  usage_priority = "secondary-output"
}
```
 */
interface ElectricEnergySource extends BaseEnergySource {
    /**
     * How much energy this entity can hold.
     * @example ```
    buffer_capacity = "5MJ"
    ```
     */
    buffer_capacity?: Energy;
    /**
     * How much energy (per second) will be continuously removed from the energy buffer. It is applied as a constant consumption-per-tick, even when the entity is not {@link active | runtime:LuaEntity::active}.
     *
     * If this is an output energy source then the drain will only affect this energy source's buffer, it will not result in energy being drawn from the network.
     *
     * If this is an input energy source then the drain is shown in the tooltip as "Min. [Minimum] Consumption".
     * @example ```
    drain = "1kW"
    ```
     */
    drain?: Energy;
    /**
     * The rate at which energy can be taken, from the network, to refill the energy buffer. `0` means no transfer.
     * @example ```
    input_flow_limit = "300kW"
    ```
     */
    input_flow_limit?: Energy;
    /**
     * The rate at which energy can be provided, to the network, from the energy buffer. `0` means no transfer.
     * @example ```
    output_flow_limit = "300kW"
    ```
     */
    output_flow_limit?: Energy;
    type: 'electric';
    /**
     * @example ```
    usage_priority = "secondary-input"
    ```
     */
    usage_priority: ElectricUsagePriority;
}
/**
 * Used to specify priority of energy usage in the {@link electric system | https://wiki.factorio.com/Electric_system}.
 * @example ```
usage_priority = "primary-input"
```
 */
type ElectricUsagePriority = /**
 * Used for the most important machines, for example laser turrets.
 */
'primary-input' | 'primary-output' | /**
 * Used for all other machines.
 */
'secondary-input' | /**
 * Used in steam generators.
 */
'secondary-output' | /**
 * As input/output used for accumulators, to collect the overproduction or provide energy when neither primary/secondary output can't.
 */
'tertiary' | /**
 * Can only be used by {@link SolarPanelPrototype | prototype:SolarPanelPrototype}, will be ignored otherwise.
 */
'solar' | /**
 * Can only be used by {@link LampPrototype | prototype:LampPrototype}, will be ignored otherwise.
 */
'lamp' | /**
 * Can only be used by {@link ElectricEnergyInterfacePrototype | prototype:ElectricEnergyInterfacePrototype}, will be ignored otherwise.
 */
'dynamic';
/**
 * If this is loaded as a single ElementImageSetLayer, it gets used as `base`.
 */
type ElementImageSet = {
    base?: ElementImageSetLayer;
    glow?: ElementImageSetLayer;
    shadow?: ElementImageSetLayer;
} | ElementImageSetLayer;
/**
 * If this is loaded as a Sprite, it gets used as `center`.
 */
type ElementImageSetLayer = {
    background_blur?: boolean;
    background_blur_sigma?: float;
    /**
     * Sets `top_border`, `right_border`, `bottom_border` and `left_border`.
     *
     * Only loaded if `corner_size` is not defined. Only loaded if `type` is `"composition"`.
     */
    border?: int32;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    bottom?: Sprite;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    bottom_border?: int32;
    bottom_outer_border_shift?: int32;
    bottom_tiling?: boolean;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    bottom_width?: SpriteSizeType;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    center?: Sprite;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    center_height?: SpriteSizeType;
    center_tiling_horizontal?: boolean;
    center_tiling_vertical?: boolean;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    center_width?: SpriteSizeType;
    /**
     * If this is a tuple, the first member of the tuple is width and the second is height. Otherwise the size is both width and height.
     *
     * Only loaded if `type` is `"composition"`.
     * @example ```
    {
      -- How an ElementImageSet is loaded which has only one layer, which uses the corner_size shown in the diagram
      base = {position = {0, 17}, corner_size = 8}
    }
    ```
     */
    corner_size?: uint16 | [
        uint16,
        uint16
    ];
    custom_horizontal_tiling_sizes?: uint32[];
    /**
     * Defines whether the border should be drawn inside the widget, which affects the padding and content size of the widget, or outside of the widget which doesn't affect size. The outer draw type is most commonly used for shadows, glows and insets.
     */
    draw_type?: 'inner' | 'outer';
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    filename?: FileName;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    left?: Sprite;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    left_border?: int32;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    left_bottom?: Sprite;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    left_height?: SpriteSizeType;
    left_outer_border_shift?: int32;
    /**
     * Tiling is used to make a side (not corner) texture repeat instead of being stretched.
     */
    left_tiling?: boolean;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    left_top?: Sprite;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    load_in_minimal_mode?: boolean;
    opacity?: double;
    overall_tiling_horizontal_padding?: uint16;
    /**
     * Overall tiling is used to make the overall texture repeat instead of being stretched.
     */
    overall_tiling_horizontal_size?: uint16;
    overall_tiling_horizontal_spacing?: uint16;
    overall_tiling_vertical_padding?: uint16;
    overall_tiling_vertical_size?: uint16;
    overall_tiling_vertical_spacing?: uint16;
    /**
     * Mandatory if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    position?: MapPosition;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    right?: Sprite;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    right_border?: int32;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    right_bottom?: Sprite;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    right_height?: SpriteSizeType;
    right_outer_border_shift?: int32;
    right_tiling?: boolean;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    right_top?: Sprite;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    scale?: double;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    stretch_monolith_image_to_size?: boolean;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    tint?: Color;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    top?: Sprite;
    /**
     * Only loaded if `type` is `"composition"`.
     */
    top_border?: int32;
    top_outer_border_shift?: int32;
    top_tiling?: boolean;
    /**
     * Only loaded if `corner_size` is defined. Only loaded if `type` is `"composition"`.
     */
    top_width?: SpriteSizeType;
    type?: 'none' | 'composition';
} | Sprite;
/**
 * Root style: `"empty_widget"`
 */
interface EmptyWidgetStyleSpecificationBase extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    graphical_set?: ElementImageSet;
    type: string;
}
interface EnemyEvolutionSettings {
    /**
     * Percentual increase in the evolution factor for every destroyed spawner
     */
    destroy_factor: double;
    enabled: boolean;
    /**
     * Percentual increase in the evolution factor for 1 pollution unit
     */
    pollution_factor: double;
    /**
     * Percentual increase in the evolution factor for every second (60 ticks)
     */
    time_factor: double;
}
interface EnemyExpansionSettings {
    /**
     * Cooldown in ticks for dispatching units when building bases.
     */
    build_base_unit_dispatch_cooldown: uint32;
    building_coefficient: double;
    enabled: boolean;
    enemy_building_influence_radius: uint32;
    /**
     * Exponential factor used to determine the size of the settler group based on the evolution factor. The size is calculated as: `size = random(min_size, max_size) * (evolution_group_size_factor ^ evolution_factor)`
     */
    evolution_group_size_factor: double;
    friendly_base_influence_radius: uint32;
    /**
     * A chunk has to have at most this much percent unbuildable tiles for it to be considered a candidate. This is to avoid chunks full of water to be marked as candidates.
     */
    max_colliding_tiles_coefficient: double;
    /**
     * In ticks.
     */
    max_expansion_cooldown: uint32;
    /**
     * Distance in chunks from the furthest base around. This prevents expansions from reaching too far into the player's territory.
     */
    max_expansion_distance: uint32;
    /**
     * Ticks to expand to a single position for a base is used. Cooldown is calculated as follows: `cooldown = lerp(max_expansion_cooldown, min_expansion_cooldown, -e^2 + 2 * e)` where `lerp` is the linear interpolation function, and e is the current evolution factor.
     */
    min_expansion_cooldown: uint32;
    /**
     * Distance in chunks from the furthest base around to prevent expansions from being too close to existing bases.
     */
    min_expansion_distance: uint32;
    neighbouring_base_chunk_coefficient: double;
    neighbouring_chunk_coefficient: double;
    other_base_coefficient: double;
    settler_group_max_size: uint32;
    /**
     * Size of the group that goes to build new base.
     */
    settler_group_min_size: uint32;
}
interface EnemySpawnerAbsorption {
    absolute: double;
    proportional: double;
}
interface EnemySpawnerGraphicsSet {
    animations?: AnimationVariations;
    integration?: SpriteVariations;
    random_animation_offset?: boolean;
    underwater_animations?: AnimationVariations;
    underwater_layer_offset?: int8;
    water_effect_map_animations?: AnimationVariations;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
/**
 * Specifies an amount of electric energy in joules, or electric energy per time in watts.
 *
 * Internally, the input in `Watt` or `Joule/second` is always converted into `Joule/tick`, where 1 second is equal to 60 ticks. This means it uses the following formula: `Power in Joule/tick = Power in Watt / 60`. See {@link Power | https://wiki.factorio.com/Units#Power}.
 *
 * Supported Multipliers:
 *
 * - `k`: 10^3, or 1 000
 *
 * - `M`: 10^6
 *
 * - `G`: 10^9
 *
 * - `T`: 10^12
 *
 * - `P`: 10^15
 *
 * - `E`: 10^18
 *
 * - `Z`: 10^21
 *
 * - `Y`: 10^24
 *
 * - `R`: 10^27
 *
 * - `Q`: 10^30
 * @example ```
buffer_capacity = "5MJ"
input_flow_limit = "300W"
-- the following two lines result in the same power consumption:
energy_usage = "60W"
energy_usage = "1J" -- not recommended, Watt is convention for power
```
 */
type Energy = string;
/**
 * Loaded as one of the {@link BaseEnergySource | prototype:BaseEnergySource} extensions, based on the value of the `type` key.
 */
type EnergySource = /**
 * Loaded when the `type` is `"electric"`.
 */
ElectricEnergySource | /**
 * Loaded when the `type` is `"burner"`.
 */
BurnerEnergySource | /**
 * Loaded when the `type` is `"heat"`.
 */
HeatEnergySource | /**
 * Loaded when the `type` is `"fluid"`.
 */
FluidEnergySource | /**
 * Loaded when the `type` is `"void"`.
 */
VoidEnergySource;
interface EnterVehicleTipTrigger extends CountBasedTipTrigger {
    match_type_only?: boolean;
    type: 'enter-vehicle';
    vehicle?: EntityID;
}
/**
 * A single tiles worth of animations used when building entities.
 */
interface EntityBuildAnimationPiece {
    /**
     * The animation must have a total of 32 frames.
     */
    body: Animation;
    /**
     * The animation must have a total of 32 frames.
     */
    top: Animation;
}
/**
 * A set of animations used when building entities on space platforms. All EntityBuildAnimationPieces must have the same animation speed.
 */
interface EntityBuildAnimations {
    back_left: EntityBuildAnimationPiece;
    back_right: EntityBuildAnimationPiece;
    front_left: EntityBuildAnimationPiece;
    front_right: EntityBuildAnimationPiece;
}
/**
 * The name of an {@link EntityPrototype | prototype:EntityPrototype}.
 * @example ```
"stone-furnace"
```
 * @example ```
"bulk-inserter"
```
 */
type EntityID = string;
type EntityIDFilter = {
    /**
     * Only loaded if `quality` is defined.
     */
    comparator?: ComparatorString;
    name: EntityID;
    quality?: QualityID;
} | EntityID;
/**
 * An array containing the following values.
 *
 * If an entity is a {@link building | runtime:LuaEntityPrototype::is_building} and has the `"player-creation"` flag set, it is considered for multiple enemy/unit behaviors:
 *
 * - Autonomous enemy attacks (usually triggered by pollution) can only attack within chunks that contain at least one entity that is both a building and a player-creation.
 *
 * - Enemy expansion considers entities that are both buildings and player-creations as "enemy" entities that may block expansion.
 * @example ```
flags = {"placeable-neutral", "player-creation"}
```
 */
type EntityPrototypeFlags = (/**
 * Can't be rotated before or after placing.
 */
'not-rotatable' | /**
 * Determines the default force when placing entities in the map editor and using the *AUTO* option for the force.
 */
'placeable-neutral' | /**
 * Determines the default force when placing entities in the map editor and using the *AUTO* option for the force.
 */
'placeable-player' | /**
 * Determines the default force when placing entities in the map editor and using the *AUTO* option for the force.
 */
'placeable-enemy' | /**
 * Refers to the fact that most entities are placed on an invisible 'grid' within the world, entities with this flag do not have to line up with this grid (like trees and land-mines).
 */
'placeable-off-grid' | /**
 * Makes it possible for the biter AI to target the entity as a distraction in distraction mode {@link by_anything | runtime:defines.distraction.by_anything}. Makes it possible to blueprint, deconstruct, and repair the entity (can be turned off again using the specific flags). Enables smoke to be created automatically when building the entity. If the entity does not have {@link EntityPrototype::map_color | prototype:EntityPrototype::map_color} set, this flag makes the entity appear on the map/minimap with the default color specified in the {@link UtilityConstants | prototype:UtilityConstants}.
 */
'player-creation' | /**
 * Uses 45 degree angle increments when selecting direction.
 */
'building-direction-8-way' | /**
 * Used to automatically detect the proper direction, if possible. Used by base with the pump, train stop, and train signal.
 */
'filter-directions' | /**
 * When set, entity will be possible to obtain by using {@link LuaGameScript::get_entity_by_unit_number | runtime:LuaGameScript::get_entity_by_unit_number}.
 */
'get-by-unit-number' | /**
 * This is used to specify that the entity breathes air, and so is affected by poison (currently {@link poison capsules | https://wiki.factorio.com/Poison_capsule} are the only source).
 */
'breaths-air' | /**
 * Used to specify that the entity can not be 'healed' by repair-packs (or construction robots with repair packs)
 */
'not-repairable' | /**
 * The entity does not get drawn on the map.
 */
'not-on-map' | /**
 * The entity can not be deconstructed.
 */
'not-deconstructable' | /**
 * The entity can not be used in blueprints.
 */
'not-blueprintable' | /**
 * Always show the entity in selection lists/Factoriopedia.
 */
'always-show' | /**
 * Hides the alt-info of an entity in alt-mode, for example the recipe icon.
 */
'hide-alt-info' | /**
 * Do not apply fire stickers to the entity.
 */
'not-flammable' | /**
 * Prevents inserters and loaders from taking items from this entity.
 */
'no-automated-item-removal' | /**
 * Prevents inserters and loaders from inserting items into this entity.
 */
'no-automated-item-insertion' | /**
 * This flag does nothing when set in the data stage because it gets overridden by {@link EntityPrototype::allow_copy_paste | prototype:EntityPrototype::allow_copy_paste}. Thus, it must be set on the entity via that property.
 */
'no-copy-paste' | /**
 * Disallows selection of the entity even when a selection box is specified for other reasons. For example, selection boxes are used to determine the size of outlines to be shown when highlighting entities inside electric pole ranges. This flag does nothing when set in the data stage because it gets overridden by {@link EntityPrototype::selectable_in_game | prototype:EntityPrototype::selectable_in_game}. Thus, it must be set on the entity via that property.
 */
'not-selectable-in-game' | /**
 * The entity can't be selected by the {@link upgrade planner | https://wiki.factorio.com/Upgrade_planner}.
 */
'not-upgradable' | /**
 * The entity is not shown in the kill statistics.
 */
'not-in-kill-statistics' | 'building-direction-16-way' | /**
 * For entities with control behavior that supports logistic connection, if this flag is set then entity will not be able to connect to logistic network.
 */
'no-logistic-connection' | 'snap-to-rail-support-spot' | /**
 * The entity is not shown in the made in property of recipe tooltips and Factoriopedia.
 */
'not-in-made-in' | /**
 * The entity is not shown in the bonus GUI.
 */
'not-in-bonus-gui' | /**
 * The entity is not shown in the mined-by tooltip for resources.
 */
'not-in-mined-by')[];
/**
 * How far (in tiles) entities should be rendered outside the visible area of the screen.
 */
interface EntityRendererSearchBoxLimits {
    /**
     * Min value 4, max value 15. Min value 4 to compensate for tall entities like electric poles.
     */
    bottom: uint8;
    /**
     * Min value 6, max value 15. Min value 6 to compensate for shadows.
     */
    left: uint8;
    /**
     * Min value 3, max value 15.
     */
    right: uint8;
    /**
     * Min value 3, max value 15.
     */
    top: uint8;
}
type EntityStatus = 'working' | 'normal' | 'ghost' | 'not-plugged-in-electric-network' | 'networks-connected' | 'networks-disconnected' | 'no-ammo' | 'waiting-for-target-to-be-built' | 'waiting-for-train' | 'no-power' | 'low-temperature' | 'charging' | 'discharging' | 'fully-charged' | 'no-fuel' | 'no-food' | 'out-of-logistic-network' | 'no-recipe' | 'input-fluid-too-cold' | 'input-fluid-too-hot' | 'no-ingredients' | 'no-input-fluid' | 'no-research-in-progress' | 'no-minable-resources' | 'low-input-fluid' | 'low-power' | 'not-connected-to-rail' | 'cant-divide-segments' | 'recharging-after-power-outage' | 'no-modules-to-transmit' | 'disabled-by-control-behavior' | 'opened-by-circuit-network' | 'closed-by-circuit-network' | 'disabled-by-script' | 'disabled' | 'turned-off-during-daytime' | 'fluid-ingredient-shortage' | 'item-ingredient-shortage' | 'full-output' | 'not-enough-space-in-output' | 'full-burnt-result-output' | 'marked-for-deconstruction' | 'missing-required-fluid' | 'missing-science-packs' | 'waiting-for-source-items' | 'waiting-for-space-in-destination' | 'preparing-rocket-for-launch' | 'waiting-to-launch-rocket' | 'waiting-for-space-in-platform-hub' | 'launching-rocket' | 'thrust-not-required' | 'not-enough-thrust' | 'on-the-way' | 'waiting-in-orbit' | 'waiting-for-rocket-to-arrive' | 'waiting-to-clear-drop-slots' | 'no-path' | 'broken' | 'none' | 'frozen' | 'paused' | 'not-connected-to-hub-or-pad' | 'too-far-from-pad-to-unload' | 'computing-navigation' | 'no-filter' | 'waiting-at-stop' | 'waiting-for-upgrade' | 'destination-stop-full' | 'pipeline-overextended' | 'no-spot-seedable-by-inputs' | 'waiting-for-plants-to-grow' | 'recipe-not-researched' | 'armed';
/**
 * Triggered when a player fast-transfers something to or from an entity, similar to the {@link on_player_fast_transferred | runtime:on_player_fast_transferred} event.
 */
interface EntityTransferTipTrigger extends CountBasedTipTrigger {
    /**
     * Whether the transfer should be into or out of the player.
     */
    transfer?: 'in' | 'out';
    type: 'entity-transfer';
}
/**
 * The name of an {@link EquipmentCategory | prototype:EquipmentCategory}.
 * @example ```
"armor"
```
 */
type EquipmentCategoryID = string;
/**
 * The name of an {@link EquipmentGridPrototype | prototype:EquipmentGridPrototype}.
 * @example ```
"small-equipment-grid"
```
 * @example ```
"spidertron-equipment-grid"
```
 */
type EquipmentGridID = string;
/**
 * The name of an {@link EquipmentPrototype | prototype:EquipmentPrototype}.
 * @example ```
"fusion-reactor-equipment"
```
 * @example ```
"exoskeleton-equipment"
```
 */
type EquipmentID = string;
/**
 * The shape and dimensions of an equipment module.
 */
interface EquipmentShape {
    height: uint32;
    /**
     * Only used when when `type` is `"manual"`. Each inner array is a "position" inside width×height of the equipment. Each positions that is defined is a filled squares of the equipment shape. `{0, 0}` is the upper left corner of the equipment.
     * @example ```
    -- A set of points which fall within the width/height - can't be empty
    points =
    {
      {0, 0}, {1, 0}, {2, 0}, {3, 0},
      {0, 1},                 {3, 1},
      {0, 2},                 {3, 2},
      {0, 3}, {1, 3}, {2, 3}, {3, 3}
    }
    ```
     */
    points?: uint32[][];
    /**
     * The shape. When using "manual", `points` must be defined.
     */
    type: 'full' | 'manual';
    width: uint32;
}
type ExplosionDefinition = EntityID | {
    name: EntityID;
    offset?: Vector;
};
type Fade = {
    from?: ControlPoint;
    to?: ControlPoint;
} | AttenuationType;
interface Fades {
    /**
     * At least one of `fade_in`and `fade_out` needs to be defined.
     */
    fade_in?: Fade;
    /**
     * At least one of `fade_in`and `fade_out` needs to be defined.
     */
    fade_out?: Fade;
}
interface FastBeltBendTipTrigger extends CountBasedTipTrigger {
    type: 'fast-belt-bend';
}
interface FastReplaceTipTrigger extends CountBasedTipTrigger {
    match_type_only?: boolean;
    source?: EntityID;
    target?: EntityID;
    type: 'fast-replace';
}
/**
 * A dictionary of feature flags and their status. It can be used to adjust prototypes based on whether the feature flags are enabled. It is accessible through the global object named `feature_flags`.
 *
 * See the {@link mod structure | auxiliary:mod-structure} documentation for more information on what each feature flag affects.
 * @example ```
-- sets coal to spoil only when the spoiling feature flag is enabled
if feature_flags["spoiling"] then
  data.raw.item.coal.spoil_ticks = 600
end
```
 */
interface FeatureFlags {
    expansion: boolean;
    expansion_shaders: boolean;
    freezing: boolean;
    quality: boolean;
    rail_bridges: boolean;
    segmented_units: boolean;
    space_travel: boolean;
    spoiling: boolean;
}
/**
 * A slash `"/"` is always used as the directory delimiter. A path always begins with the specification of a root, which can be one of three formats:
 *
 * - **core**: A path starting with `__core__` will access the resources in the data/core directory, these resources are always accessible regardless of mod specifications.
 *
 * - **base**: A path starting with `__base__` will access the resources in the base mod in data/base directory. These resources are usually available, as long as the base mod isn't removed/deactivated.
 *
 * - **mod path**: The format `__<mod-name>__` is placeholder for root of any other mod (mods/<mod-name>), and is accessible as long as the mod is active.
 *
 * Relative paths using `..` are not supported.
 * @example ```
filename = "__base__/graphics/entity/accumulator/accumulator.png"
```
 * @example ```
filename = "__a-mod__/animations/assembler.png"
```
 */
type FileName = string;
interface FlipEntityTipTrigger extends CountBasedTipTrigger {
    type: 'flip-entity';
}
/**
 * Root style: `"flow"`
 */
interface FlowStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    horizontal_spacing?: int32;
    /**
     * Required on the root style.
     */
    max_on_row?: int32;
    type: 'flow_style';
    /**
     * Required on the root style.
     */
    vertical_spacing?: int32;
}
/**
 * A fluid amount. The amount is stored as a fixed-size signed 64 bit integer, with 24 bits reserved for decimal precision, meaning the smallest value step is `1/2^24`.
 */
type FluidAmount = double;
/**
 * Used to set the fluid amount an entity can hold, as well as the connection points for pipes leading into and out of the entity.
 *
 * Entities can have multiple fluidboxes. These can be part of a {@link FluidEnergySource | prototype:FluidEnergySource}, or be specified directly in the entity prototype.
 * @example ```
fluid_box =
{
  volume = 200,
  pipe_covers = pipecoverspictures(),
  pipe_connections =
  {
    {flow_direction = "input-output", direction = defines.direction.west, position = {-1, 0.5}},
    {flow_direction = "input-output", direction = defines.direction.east, position = {1, 0.5}}
  },
  production_type = "input-output",
  filter = "water"
}
```
 */
interface FluidBox {
    /**
     * Defaults to true if `pipe_picture` is not defined, otherwise defaults to false.
     */
    always_draw_covers?: boolean;
    draw_only_when_connected?: boolean;
    /**
     * Array of the {@link WorkingVisualisation::name | prototype:WorkingVisualisation::name} of working visualisations to enable when this fluidbox is present.
     *
     * If `draw_only_when_connected` is `true`, then the working visualisation are only enabled when this is *connected*.
     */
    enable_working_visualisations?: string[];
    /**
     * Can be used to specify which fluid is allowed to enter this fluid box. See {@link here | https://forums.factorio.com/viewtopic.php?f=28&t=46302}.
     */
    filter?: FluidID;
    /**
     * The max extent that a pipeline with this fluidbox can span. A given pipeline's extent is calculated as the min extent of all the fluidboxes that comprise it.
     */
    max_pipeline_extent?: uint32;
    /**
     * Pipe picture variation used when owner machine is flipped. If no picture is loaded, pipe_picture is used instead.
     */
    mirrored_pipe_picture?: Sprite4Way;
    /**
     * Frozen pipe picture variation used when owner machine is flipped. If no picture is loaded, pipe_picture_frozen is used instead.
     */
    mirrored_pipe_picture_frozen?: Sprite4Way;
    /**
     * Connection points to connect to other fluidboxes. This is also marked as blue arrows in alt mode. Fluid may flow in or out depending on the `type` field of each connection.
     *
     * Connection points may depend on the direction the entity is facing. These connection points cannot share positions with one another or the connection points of another fluid box belonging to the same entity.
     *
     * Can't have more than 255 connections.
     */
    pipe_connections: PipeConnectionDefinition[];
    /**
     * The pictures to show when no fluid box is connected to this one.
     */
    pipe_covers?: Sprite4Way;
    pipe_covers_frozen?: Sprite4Way;
    pipe_picture?: Sprite4Way;
    pipe_picture_frozen?: Sprite4Way;
    production_type?: ProductionType;
    render_layer?: RenderLayer;
    /**
     * Set the secondary draw order for all orientations. Used to determine render order for sprites with the same `render_layer` in the same position. Sprites with a higher `secondary_draw_order` are drawn on top.
     */
    secondary_draw_order?: int8;
    /**
     * Set the secondary draw order for each orientation. Used to determine render order for sprites with the same `render_layer` in the same position. Sprites with a higher `secondary_draw_order` are drawn on top.
     *
     * The individual directions default to the value of `secondary_draw_order`.
     */
    secondary_draw_orders?: FluidBoxSecondaryDrawOrders;
    /**
     * Must be greater than 0.
     */
    volume: FluidAmount;
    /**
     * A fraction of the volume that will be "reserved" and cannot be removed by flow operations. This does nothing if the fluidbox is part of a fluid segment.
     */
    volume_reservation_fraction?: float;
}
type FluidBoxLinkedConnectionID = uint32;
interface FluidBoxSecondaryDrawOrders {
    east?: int8;
    north?: int8;
    south?: int8;
    west?: int8;
}
interface FluidEnergySource extends BaseEnergySource {
    /**
     * If set to `true`, the available power output is based on the {@link FluidPrototype::fuel_value | prototype:FluidPrototype::fuel_value}. Otherwise, the available power output will be based on the fluid temperature and {@link FluidPrototype::heat_capacity | prototype:FluidPrototype::heat_capacity}: `energy = fluid_amount * (fluid_temperature - fluid_default_temperature) * fluid_heat_capacity * effectivity`
     */
    burns_fluid?: boolean;
    /**
     * Property is only used when `burns_fluid` is `true` and the fluid has a {@link fuel_value | prototype:FluidPrototype::fuel_value} of `0`, or when `burns_fluid` is `false` and the fluid is at its `default_temperature`.
     *
     * In those cases, this property determines whether the fluid should be destroyed, meaning that the fluid is consumed at the rate of `fluid_usage_per_tick`, without producing any power.
     */
    destroy_non_fuel_fluid?: boolean;
    /**
     * `1` means 100% effectivity. Must be greater than `0`.
     *
     * How much energy the fluid energy source produces compared to how much energy it consumes. For example, an effectivity of 0.5
     */
    effectivity?: double;
    /**
     * All standard fluid box configurations are acceptable, but the type must be `"input"` or `"input-output"` to function correctly. `scale_fluid_usage = true`, `fluid_usage_per_tick`, or a filter on the fluidbox must be set to be able to calculate the fluid usage of the energy source.
     */
    fluid_box: FluidBox;
    /**
     * The number of fluid units the energy source uses per tick. If used with `scale_fluid_usage`, this specifies the maximum. If this value is not set, `scale_energy_usage` is `false` and a fluid box filter is set, the game will attempt to calculate this value from the fluid box filter's fluid's `fuel_value` or `heat_capacity` and the entity's `energy_usage`. If `burns_fluid` is `false`, `maximum_temperature` will also be used. If the attempt of the game to calculate this value fails (`scale_energy_usage` is `false` and a fluid box filter is set), then `scale_energy_usage` will be forced to `true`, to prevent the energy source from being an infinite fluid sink. More context {@link on the forums | https://forums.factorio.com/90613}.
     */
    fluid_usage_per_tick?: FluidAmount;
    /**
     * When set, fluids consumed and produced by this energy source will not appear in fluid production statistics.
     */
    hide_from_stats?: boolean;
    light_flicker?: LightFlickeringDefinition;
    /**
     * If specified, an input fluid above this temperature will cause the fluid energy source to stop working.
     */
    maximum_input_temperature?: float;
    /**
     * If this is specified while `scale_fluid_usage` is `false` and `fluid_usage_per_tick` is not specified, the game will use this value to calculate `fluid_usage_per_tick`. To do that, the filter on the `fluid_box` must be set.
     *
     * Only loaded if `burns_fluid` is `false`.
     */
    maximum_temperature?: float;
    /**
     * If specified, an input fluid below this temperature will cause the fluid energy source to stop working.
     */
    minimum_input_temperature?: float;
    output_fluid_box?: FluidBox;
    /**
     * Scales the energy source's fluid usage to its maximum power output.
     *
     * If this is `false` the energy source will overconsume fluid. For example when higher than `maximum_temperature` fluid is fed to the energy source, it will consume the full `fluid_usage_per_tick` and any of the extra energy in the fluid (in the form of higher temperature) is wasted. Setting scale_fluid_usage to `true` prevents this behavior.
     */
    scale_fluid_usage?: boolean;
    smoke?: SmokeSource[];
    /**
     * Fluid and amount produced per 1 unit of fluid consumed. Only used when `output_fluid_box` is defined. If this value is not provided, {@link FluidPrototype::spent_fluid | prototype:FluidPrototype::spent_fluid} will be used based on the input fluid being consumed.
     */
    spent_fluid?: SpentFluidSpecification;
    type: 'fluid';
}
type FluidFlowDirection = 'input-output' | 'input' | 'output';
/**
 * The name of a {@link FluidPrototype | prototype:FluidPrototype}.
 * @example ```
"water"
```
 * @example ```
"lubricant"
```
 */
type FluidID = string;
/**
 * A fluid ingredient definition.
 * @example ```
{type="fluid", name="water", amount=50}
```
 */
interface FluidIngredientPrototype {
    /**
     * Can not be `<= 0`.
     */
    amount: FluidAmount;
    /**
     * Used to specify which {@link CraftingMachinePrototype::fluid_boxes | prototype:CraftingMachinePrototype::fluid_boxes} this ingredient should use. It will use this one fluidbox. The index is 1-based and separate for input and output fluidboxes.
     */
    fluidbox_index?: uint32;
    /**
     * Used to set crafting machine fluidbox volumes. Must be at least 1.
     */
    fluidbox_multiplier?: uint8;
    /**
     * Amount that should not be included in the consumption statistics, typically with a matching product having the same amount set as {@link ignored_by_stats | prototype:FluidProductPrototype::ignored_by_stats}.
     */
    ignored_by_stats?: FluidAmount;
    /**
     * If `temperature` is not set, this sets the expected maximum temperature of the fluid ingredient.
     */
    maximum_temperature?: float;
    /**
     * If `temperature` is not set, this sets the expected minimum temperature of the fluid ingredient.
     */
    minimum_temperature?: float;
    /**
     * The name of a {@link FluidPrototype | prototype:FluidPrototype}.
     */
    name: FluidID;
    /**
     * Additional fluid boxes that will be also used by this fluid ingredient. If a machine does not have a fluid box with that index, then this index will be silently skipped without making recipe uncraftable.
     *
     * Only loaded if `fluidbox_index` is defined.
     */
    optional_fluidbox_indexes?: uint32[];
    /**
     * Sets the expected temperature of the fluid ingredient.
     */
    temperature?: float;
    type: 'fluid';
}
/**
 * A fluid product definition.
 */
interface FluidProductPrototype extends ProductPrototypeBase {
    /**
     * Can not be `< 0`.
     */
    amount?: FluidAmount;
    /**
     * Only loaded, and mandatory if `amount` is not defined.
     *
     * If set to a number that is less than `amount_min`, the game will use `amount_min` instead.
     */
    amount_max?: FluidAmount;
    /**
     * Only loaded, and mandatory if `amount` is not defined.
     *
     * Can not be `< 0`.
     */
    amount_min?: FluidAmount;
    /**
     * Used to specify which {@link CraftingMachinePrototype::fluid_boxes | prototype:CraftingMachinePrototype::fluid_boxes} this product should use. It will use this one fluidbox. The index is 1-based and separate for input and output fluidboxes.
     */
    fluidbox_index?: uint32;
    /**
     * Used to set crafting machine fluidbox volumes. Must be at least 1.
     */
    fluidbox_multiplier?: uint8;
    /**
     * Amount that should be deducted from any productivity induced bonus crafts.
     *
     * This value can safely be set larger than the maximum expected craft amount, any excess is ignored.
     *
     * This value is ignored when {@link allow_productivity | prototype:RecipePrototype::allow_productivity} is `false`.
     */
    ignored_by_productivity?: FluidAmount;
    /**
     * Amount that should not be included in the fluid production statistics, typically with a matching ingredient having the same amount set as {@link ignored_by_stats | prototype:FluidIngredientPrototype::ignored_by_stats}.
     *
     * If `ignored_by_stats` is larger than the amount crafted (for instance due to probability) it will instead show as consumed.
     *
     * Products with `ignored_by_stats` defined will not be set as recipe through the circuit network when using the product's fluid-signal.
     */
    ignored_by_stats?: FluidAmount;
    /**
     * The name of a {@link FluidPrototype | prototype:FluidPrototype}.
     */
    name: FluidID;
    /**
     * Additional fluid boxes that will be also used by this fluid product. If a machine does not have a fluid box with that index, then this index will be silently skipped without making recipe uncraftable.
     *
     * Only loaded if `fluidbox_index` is defined.
     */
    optional_fluidbox_indexes?: uint32[];
    /**
     * The temperature of the fluid product.
     */
    temperature?: float;
    type: 'fluid';
}
interface FogEffectProperties {
    color1?: Color;
    color2?: Color;
    detail_noise_texture: EffectTexture;
    /**
     * `gleba` type is rendered per chunk and opacity of fog depends on count of tiles with {@link lowland_fog | prototype:TilePrototype::lowland_fog} set to `true` on the chunk.
     */
    fog_type?: 'vulcanus' | 'gleba';
    shape_noise_texture: EffectTexture;
    tick_factor?: float;
}
interface FogMaskShapeDefinition {
    falloff?: float;
    rect: SimpleBoundingBox;
}
interface FollowerRobotLifetimeModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'follower-robot-lifetime';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface FootprintParticle {
    /**
     * The name of the particle that should be created when the character walks on the defined tiles.
     */
    particle_name?: ParticleID;
    /**
     * The tiles this footprint particle is shown on when the player walks over them.
     */
    tiles: TileID[];
    /**
     * Whether this footprint particle should be the default particle that is used for `tiles` that don't have an associated footprint particle.
     */
    use_as_default?: boolean;
}
interface FootstepTriggerEffectItem extends CreateParticleTriggerEffectItemBase {
    /**
     * Can be used to specify multiple CreateParticleTriggerEffectItems. If this property is defined, all properties inherited from CreateParticleTriggerEffectItem are ignored.
     */
    actions?: CreateParticleTriggerEffectItem[];
    tiles: TileID[];
    /**
     * When `true`, the trigger(s) defined in `actions` are the default triggers for tiles that don't have an associated footstep particle trigger. (ie. don't show up in one of the "tiles" lists).
     */
    use_as_default?: boolean;
}
/**
 * @example ```
footstep_particle_triggers =
{
  {
    tiles = { "water", "water-shallow" },
    type = "create-particle",
    particle_name = "water-particle",
    [...]
  },
  {
    tiles = { "grass-1", "grass-2" },
    type = "create-particle",
    particle_name = "grass-particle",
    [...]
  },
  [...]
}
```
 * @example ```
footstep_particle_triggers =
{
  {
    tiles = { "water", "water-shallow" },
    actions =
    {
      {
        type = "create-particle",
        particle_name = "water-particle-1",
        [...]
      },
      {
        type = "create-particle",
        particle_name = "water-particle-2",
        [...]
      },
      [...]
    }
  },
  {
    tiles = { "grass-1", "grass-2" },
    actions =
    {
      {
        type = "create-particle",
        particle_name = "grass-particle-1",
        [...]
      },
      {
        type = "create-particle",
        particle_name = "grass-particle-2",
        [...]
      },
      [...]
    }
  }
}
```
 */
type FootstepTriggerEffectList = FootstepTriggerEffectItem[];
type ForceCondition = /**
 * All forces pass.
 */
'all' | /**
 * Forces which will attack pass.
 */
'enemy' | /**
 * Forces which won't attack pass.
 */
'ally' | /**
 * Forces which are friends pass.
 */
'friend' | /**
 * Forces which are not friends pass.
 */
'not-friend' | /**
 * The same force pass.
 */
'same' | /**
 * The non-same forces pass.
 */
'not-same';
/**
 * Root style: `"frame"`
 */
interface FrameStyleSpecification extends BaseStyleSpecification {
    background_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    border?: BorderImageSet;
    /**
     * Required on the root style.
     */
    drag_by_title?: boolean;
    /**
     * Required on the root style.
     */
    graphical_set?: ElementImageSet;
    header_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    header_filler_style?: EmptyWidgetStyleSpecification;
    /**
     * Required on the root style.
     */
    header_flow_style?: HorizontalFlowStyleSpecification;
    /**
     * Required on the root style.
     */
    horizontal_flow_style?: HorizontalFlowStyleSpecification;
    /**
     * Required on the root style.
     */
    title_style?: LabelStyleSpecification;
    type: 'frame_style';
    /**
     * Required on the root style.
     */
    use_header_filler?: boolean;
    /**
     * Required on the root style.
     */
    vertical_flow_style?: VerticalFlowStyleSpecification;
}
interface FrequencySizeRichness {
    frequency?: MapGenSize;
    richness?: MapGenSize;
    size?: MapGenSize;
}
/**
 * The name of a {@link FuelCategory | prototype:FuelCategory}.
 * @example ```
"chemical"
```
 * @example ```
"nuclear"
```
 */
type FuelCategoryID = string;
interface FusionGeneratorDirectionGraphicsSet {
    animation?: Animation;
    /**
     * The amount of items in this array has to match the amount of {@link input fluid connections | prototype:FusionGeneratorPrototype::input_fluid_box}. Empty tables can be used as items to fulfill this requirement without defining graphics.
     */
    fluid_input_graphics?: FusionGeneratorFluidInputGraphics[];
    fusion_effect_uv_map?: Sprite;
    working_light?: Animation;
}
interface FusionGeneratorFluidInputGraphics {
    fusion_effect_uv_map?: Sprite;
    sprite?: Sprite;
    working_light?: Sprite;
}
interface FusionGeneratorGraphicsSet {
    east_graphics_set: FusionGeneratorDirectionGraphicsSet;
    glow_color?: Color;
    light?: LightDefinition;
    north_graphics_set: FusionGeneratorDirectionGraphicsSet;
    render_layer?: RenderLayer;
    south_graphics_set: FusionGeneratorDirectionGraphicsSet;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
    west_graphics_set: FusionGeneratorDirectionGraphicsSet;
}
interface FusionReactorConnectionGraphics {
    fusion_effect_uv_map?: Sprite;
    pictures?: Animation;
    working_light_pictures?: Animation;
}
interface FusionReactorGraphicsSet {
    connections_graphics?: FusionReactorConnectionGraphics[];
    default_fuel_glow_color?: Color;
    direction_to_connections_graphics?: Record<DirectionString, uint8[]>;
    fusion_effect_uv_map?: Sprite;
    light?: LightDefinition;
    /**
     * Cannot be an empty string.
     */
    plasma_category: NeighbourConnectableConnectionCategory;
    render_layer?: RenderLayer;
    structure?: Sprite4Way;
    use_fuel_glow_color?: boolean;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
    working_light_pictures?: Sprite4Way;
}
interface GameControllerVibrationData {
    /**
     * Duration in milliseconds.
     */
    duration?: uint32;
    /**
     * Vibration intensity must be between 0 and 1.
     */
    high_frequency_vibration_intensity?: float;
    /**
     * Vibration intensity must be between 0 and 1.
     */
    low_frequency_vibration_intensity?: float;
    play_for?: PlayFor;
}
interface GameViewSettings {
    /**
     * If this is defined then it sets the default value for all other properties.
     */
    default_show_value?: boolean;
    hide_tall_entities?: boolean;
    show_alert_gui?: boolean;
    show_controller_gui?: boolean;
    show_crafting_queue?: boolean;
    show_entity_info?: boolean;
    show_entity_tooltip?: boolean;
    show_hotkey_suggestions?: boolean;
    show_map_view_options?: boolean;
    show_minimap?: boolean;
    show_pins_gui?: boolean;
    show_quickbar?: boolean;
    show_rail_block_visualisation?: boolean;
    show_research_info?: boolean;
    show_shortcut_bar?: boolean;
    show_side_menu?: boolean;
    show_surface_list?: boolean;
    show_tool_bar?: boolean;
    update_entity_selection?: boolean;
}
interface GateOverRailBuildTipTrigger extends CountBasedTipTrigger {
    type: 'gate-over-rail-build';
}
interface GeneratingPowerTipTrigger extends CountBasedTipTrigger {
    type: 'generating-power';
}
interface GeneratorPictureSet {
    east?: GeneratorPictures;
    north?: GeneratorPictures;
    south?: GeneratorPictures;
    west?: GeneratorPictures;
}
interface GeneratorPictures {
    animation?: Animation;
    frozen_patch?: Sprite;
}
interface GhostShimmerConfig {
    blend_mode: int32;
    distortion: float;
    /**
     * The array must have at least 6 elements.
     */
    distortion_layers: GhostShimmerDistortionData[];
    /**
     * The array must have at least 6 elements.
     */
    overlay_layers: GhostShimmerOverlayData[];
    proportional_distortion: boolean;
    tint: Color;
    visualize_borders: boolean;
    world_uv_modulo: int32;
}
interface GhostShimmerDistortionData {
    intensity: float;
    shape: int32;
    x: float;
    y: float;
}
interface GhostShimmerOverlayData {
    blend_mode: int32;
    cutoff: float;
    shape: int32;
    tint: Color;
    x: float;
    y: float;
}
interface GhostTintSet {
    ghost_delivery_tint: Color;
    ghost_tint: Color;
    tile_ghost_delivery_tint: Color;
    tile_ghost_tint: Color;
    /**
     * Wires are hard to read when the ghost_tint is very saturated, so they use a separate tint color for better fine tuning.
     */
    wire_tint: Color;
}
interface GigaCargoHatchDefinition {
    /**
     * Cannot use `fade_ticks`.
     */
    closing_sound?: InterruptibleSound;
    covered_hatches: uint32[];
    hatch_graphics_back?: Animation;
    hatch_graphics_front?: Animation;
    hatch_render_layer_back?: RenderLayer;
    hatch_render_layer_front?: RenderLayer;
    /**
     * Cannot use `fade_ticks`.
     */
    opening_sound?: InterruptibleSound;
}
/**
 * Note that when any technology prototype changes (regardless of which mod it belongs to), the game re-applies all researched technology effects, including `"give-item"` modifiers. This means that players will receive the item again, even if they already received it previously. This can be undesirable.
 */
interface GiveItemModifier extends BaseModifier {
    /**
     * Must be >= `1`.
     */
    count?: ItemCountType;
    item: ItemID;
    quality?: QualityID;
    type: 'give-item';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface GlobalRecipeTints {
    primary?: Color;
    quaternary?: Color;
    secondary?: Color;
    tertiary?: Color;
}
interface GlobalTintEffectProperties {
    global_intensity: float;
    global_scale: float;
    intensity: Vector4f;
    noise_texture: EffectTexture;
    offset: Vector4f;
    scale_u: Vector4f;
    scale_v: Vector4f;
    zoom_factor: float;
    zoom_intensity: float;
}
/**
 * Root style: `"glow"`
 */
interface GlowStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    image_set?: ElementImageSet;
    type: 'glow_style';
}
/**
 * Root style: `"graph"`
 */
interface GraphStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    background_color?: Color;
    /**
     * Required on the root style.
     */
    data_line_highlight_distance?: uint32;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    graph_right_margin?: uint32;
    /**
     * Required on the root style.
     */
    graph_top_margin?: uint32;
    /**
     * Required on the root style.
     */
    grid_lines_color?: Color;
    /**
     * Required on the root style.
     */
    guide_lines_color?: Color;
    /**
     * Required on the root style.
     */
    horizontal_label_style?: LabelStyleSpecification;
    /**
     * Required on the root style.
     */
    horizontal_labels_margin?: uint32;
    /**
     * Required on the root style.
     */
    line_colors?: Color[];
    /**
     * Required on the root style.
     */
    minimal_horizontal_label_spacing?: uint32;
    /**
     * Required on the root style.
     */
    minimal_vertical_label_spacing?: uint32;
    /**
     * Required on the root style.
     */
    selection_dot_radius?: uint32;
    type: 'graph_style';
    /**
     * Required on the root style.
     */
    vertical_label_style?: LabelStyleSpecification;
    /**
     * Required on the root style.
     */
    vertical_labels_margin?: uint32;
}
interface GroupAttackTipTrigger extends CountBasedTipTrigger {
    type: 'group-attack';
}
interface GunShift4Way {
    east?: Vector;
    north: Vector;
    south?: Vector;
    west?: Vector;
}
interface GunSpeedModifier extends BaseModifier {
    /**
     * Name of the {@link AmmoCategory | prototype:AmmoCategory} that is affected.
     */
    ammo_category: AmmoCategoryID;
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    /**
     * Modification value, which will be added to the current gun speed modifier upon researching.
     */
    modifier: double;
    type: 'gun-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * Used to specify heat capacity properties without a {@link heat energy source | prototype:HeatEnergySource}.
 */
interface HeatBuffer {
    /**
     * May contain up to 32 connections.
     */
    connections?: HeatConnectionDefinition[];
    default_temperature?: double;
    heat_glow?: Sprite4Way;
    heat_picture?: Sprite4Way;
    heat_pipe_covers?: Sprite4Way;
    /**
     * Must be >= `default_temperature`.
     */
    max_temperature: double;
    max_transfer: Energy;
    min_temperature_gradient?: double;
    /**
     * Must be >= `default_temperature` and <= `max_temperature`.
     */
    min_working_temperature?: double;
    minimum_glow_temperature?: float;
    pipe_covers?: Sprite4Way;
    specific_heat: Energy;
}
/**
 * Defines the connections for {@link HeatEnergySource | prototype:HeatEnergySource} and {@link HeatBuffer | prototype:HeatBuffer}.
 */
interface HeatConnectionDefinition {
    /**
     * The "outward" direction of this heat connection. For a connection to succeed, the other heat connection must face the opposite direction (a south-facing connection needs a north-facing connection to succeed). A connection rotates with the entity.
     */
    direction: defines.direction;
    /**
     * The location of the heat pipe connection, relative to the center of the entity in the north-facing direction.
     */
    position: MapPosition;
}
interface HeatEnergySource extends BaseEnergySource {
    /**
     * May contain up to 32 connections.
     */
    connections?: HeatConnectionDefinition[];
    default_temperature?: double;
    emissions_per_minute?: Record<AirbornePollutantID, double>;
    heat_glow?: Sprite4Way;
    heat_picture?: Sprite4Way;
    heat_pipe_covers?: Sprite4Way;
    /**
     * Must be >= `default_temperature`.
     */
    max_temperature: double;
    max_transfer: Energy;
    min_temperature_gradient?: double;
    /**
     * Must be >= `default_temperature` and <= `max_temperature`.
     */
    min_working_temperature?: double;
    minimum_glow_temperature?: float;
    pipe_covers?: Sprite4Way;
    specific_heat: Energy;
    type: 'heat';
}
type HorizontalAlign = 'left' | 'center' | 'right';
/**
 * Root style: `"horizontal_flow"`
 */
interface HorizontalFlowStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    horizontal_spacing?: int32;
    type: 'horizontal_flow_style';
}
/**
 * Root style: `"horizontal_scrollbar"`
 */
interface HorizontalScrollBarStyleSpecification extends ScrollBarStyleSpecification {
    type: 'horizontal_scrollbar_style';
}
/**
 * One layer of an icon. Icon layering follows the following rules:
 *
 * - The rendering order of the individual icon layers follows the array order: Later added icon layers (higher index) are drawn on top of previously added icon layers (lower index).
 *
 * - By default the first icon layer will draw an outline (or shadow in GUI), other layers will draw it only if they have `draw_background` explicitly set to `true`. There are caveats to this though. See {@link the doc | prototype:IconData::draw_background}.
 *
 * - When the final icon is displayed with transparency (e.g. a faded out alert), the icon layer overlap may look {@link undesirable | https://forums.factorio.com/viewtopic.php?p=575844#p575844}.
 *
 * - When the final icon is displayed with a shadow (e.g. an item on the ground or on a belt when item shadows are turned on), each icon layer will {@link cast a shadow | https://forums.factorio.com/84888} and the shadow is cast on the layer below it.
 *
 * - The final icon will always be resized and centered in GUI so that all its layers (except the {@link `floating` | prototype:IconData::floating} ones) fit the target slot, but won't be resized when displayed on machines in alt-mode. For example: recipe first icon layer is size 128, scale 1, the icon group will be displayed at resolution /4 to fit the 32px GUI boxes, but will be displayed 4 times as large on buildings.
 *
 * - Shift values are based on {@link `expected_icon_size / 2` | prototype:IconData::scale}.
 *
 * The game automatically generates {@link icon mipmaps | https://factorio.com/blog/post/fff-291} for all icons. However, icons can have custom mipmaps defined. Custom mipmaps may help to achieve clearer icons at reduced size (e.g. when zooming out) than auto-generated mipmaps. If an icon file contains mipmaps then the game will automatically infer the icon's mipmap count. Icon files for custom mipmaps must contain half-size images with a geometric-ratio, for each mipmap level. Each next level is aligned to the upper-left corner, with no extra padding. Example sequence: `128x128@(0,0)`, `64x64@(128,0)`, `32x32@(192,0)` is three mipmaps.
 * @example ```
-- one icon layer
{
  icon = "__base__/graphics/icons/fluid/heavy-oil.png",
  icon_size = 64,
  scale = 0.5,
  shift = {4, -8}
}
```
 * @example ```
-- Layered icon, with size defined per layer
icons =
{
  {
    icon = "__base__/graphics/icons/fluid/barreling/barrel-empty.png",
    icon_size = 32
  },
  {
    icon = "__base__/graphics/icons/fluid/barreling/barrel-empty-side-mask.png",
    icon_size = 32,
    tint = { a = 0.75, b = 0, g = 0, r = 0 }
  },
  {
    icon = "__base__/graphics/icons/fluid/barreling/barrel-empty-top-mask.png",
    icon_size = 32,
    tint = { a = 0.75, b = 0.5, g = 0.5, r = 0.5 }
  },
  {
    icon = "__base__/graphics/icons/fluid/crude-oil.png",
    icon_size = 32,
    scale = 0.5,
    shift = {7, 8}
  }
}
```
 */
interface IconData {
    /**
     * Outline is drawn using signed distance field generated on load. One icon image will have only one SDF generated. That means if the image is used in multiple icons with different scales, the outline width won't match the desired width in all the scales except the largest one.
     */
    draw_background?: boolean;
    /**
     * When `true` the layer is not considered for calculating bounds of the icon, so it can go out of bounds of rectangle into which the icon is drawn in GUI.
     */
    floating?: boolean;
    /**
     * Path to the icon file.
     */
    icon: FileName;
    /**
     * The size of the square icon, in pixels. E.g. `32` for a 32px by 32px icon. Must be larger than `0`.
     */
    icon_size?: SpriteSizeType;
    /**
     * Defaults to `(expected_icon_size / 2) / icon_size`.
     *
     * Specifies the scale of the icon on the GUI scale. A scale of `2` means that the icon will be two times bigger on screen (and thus more pixelated).
     *
     * Expected icon sizes:
     *
     * - `512` for {@link SpaceLocationPrototype::starmap_icon | prototype:SpaceLocationPrototype::starmap_icon}.
     *
     * - `256` for {@link TechnologyPrototype | prototype:TechnologyPrototype}.
     *
     * - `128` for {@link AchievementPrototype | prototype:AchievementPrototype} and {@link ItemGroup | prototype:ItemGroup}.
     *
     * - `32` for {@link ShortcutPrototype::icons | prototype:ShortcutPrototype::icons} and `24` for {@link ShortcutPrototype::small_icons | prototype:ShortcutPrototype::small_icons}.
     *
     * - `64` for the rest of the prototypes that use icons.
     */
    scale?: double;
    /**
     * Used to offset the icon "layer" from the overall icon. The shift is applied from the center (so negative shifts are left and up, respectively). Shift values are "in pixels" where the overall icon is assumed to be `expected_icon_size / 2` pixels in width and height, meaning shift `{0, expected_icon_size/2}` will shift it by entire icon height down.
     */
    shift?: Vector;
    /**
     * The tint to apply to the icon.
     */
    tint?: Color;
}
/**
 * Specification of where and how the alt-mode icons of entities should be drawn.
 */
interface IconDrawSpecification {
    /**
     * Render layer of the icon.
     */
    render_layer?: 'entity-info-icon' | 'entity-info-icon-above' | 'air-entity-info-icon';
    scale?: float;
    /**
     * Scale of the icon when there are many items.
     */
    scale_for_many?: float;
    shift?: Vector;
}
/**
 * Specification of where and how should be the icons of individual inventories be drawn.
 */
interface IconSequencePositioning {
    inventory_index: defines.inventory;
    max_icon_rows?: uint8;
    max_icons_per_row?: uint8;
    multi_row_initial_height_modifier?: float;
    scale?: float;
    separation_multiplier?: float;
    shift?: Vector;
}
/**
 * Root style: `"image"`
 * @example ```
data.raw["gui-style"]["default"]["stretchy-sprite"] =
{
  type = "image_style",
  vertically_stretchable = "on",
  horizontally_stretchable = "on",
  stretch_image_to_widget_size = true,
}
```
 */
interface ImageStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    graphical_set?: ElementImageSet;
    invert_colors_of_picture_when_hovered_or_toggled?: boolean;
    /**
     * Required on the root style.
     */
    stretch_image_to_widget_size?: boolean;
    type: 'image_style';
}
/**
 * Item or fluid ingredient.
 * @example ```
{type="item", name="steel-plate", amount=8} -- item ingredient
```
 * @example ```
{type="fluid", name="water", amount=50} -- fluid ingredient
```
 */
type IngredientPrototype = /**
 * Loaded when the `type` is `"item"`.
 */
ItemIngredientPrototype | /**
 * Loaded when the `type` is `"fluid"`.
 */
FluidIngredientPrototype;
interface InsertItemTriggerEffectItem extends TriggerEffectItem {
    count?: ItemCountType;
    /**
     * Name of the {@link ItemPrototype | prototype:ItemPrototype} that should be created.
     */
    item: ItemID;
    quality?: QualityID;
    type: 'insert-item';
}
interface InserterStackSizeBonusModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'inserter-stack-size-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface InstantTriggerDelivery extends TriggerDeliveryItem {
    type: 'instant';
}
interface InterruptibleSound {
    fade_ticks?: uint32;
    minimal_change_per_tick?: float;
    /**
     * Has to be greater or equal to `1`.
     */
    minimal_sound_duration_for_stopped_sound?: uint16;
    /**
     * At least one of sound and stopped_sound has to be defined.
     */
    sound?: Sound;
    /**
     * At least one of sound and stopped_sound has to be defined.
     */
    stopped_sound?: Sound;
}
interface InventoryWithCustomStackSizeSpecification {
    /**
     * Must be >= stack_size_min and <= 1000000000.
     */
    stack_size_max?: ItemCountType;
    /**
     * Must be >= 1.
     */
    stack_size_min?: ItemCountType;
    /**
     * Must be >= 0.
     */
    stack_size_multiplier?: double;
    /**
     * Each record value must be >= 1. For non-stackable items this value will be ignored.
     */
    stack_size_override?: Record<ItemID, ItemCountType>;
    with_bar?: boolean;
}
interface InvokeTileEffectTriggerEffectItem extends TriggerEffectItem {
    tile_collision_mask?: TileCollisionMaskConnector;
    type: 'invoke-tile-trigger';
}
type ItemCountType = uint32;
/**
 * The name of an {@link ItemGroup | prototype:ItemGroup}.
 * @example ```
"logistics"
```
 * @example ```
"production"
```
 */
type ItemGroupID = string;
interface ItemHealthColorData {
    color: Color;
    /**
     * Cannot be negative.
     */
    threshold: float;
}
/**
 * The name of an {@link ItemPrototype | prototype:ItemPrototype}.
 * @example ```
"iron-plate"
```
 * @example ```
"blueprint-book"
```
 */
type ItemID = string;
type ItemIDFilter = {
    /**
     * Only loaded if `quality` is defined.
     */
    comparator?: ComparatorString;
    name: ItemID;
    quality?: QualityID;
} | ItemID;
/**
 * An item ingredient definition.
 * @example ```
{type="item", name="steel-plate", amount=8}
```
 * @example ```
{type="item", name="iron-plate", amount=12}
```
 */
interface ItemIngredientPrototype {
    /**
     * Cannot be `0`.
     */
    amount: uint16;
    /**
     * Amount that should not be included in the consumption statistics, typically with a matching product having the same amount set as {@link ignored_by_stats | prototype:ItemProductPrototype::ignored_by_stats}.
     */
    ignored_by_stats?: uint16;
    name: ItemID;
    /**
     * Amount of quality levels up or down this ingredient will be adjusted.
     *
     * This is the difference between the quality of the recipe and the quality of the ingredient. For a vanilla example, when legendary is selected for recipe quality, an ingredient with quality change `-1` would need to be epic quality, not legendary.
     *
     * If `quality_min` is equal to `quality_max`, this is silently set to `0` as it does not make sense to define a quality jump when ingredient quality is fixed to one value for all qualities of recipe.
     */
    quality_change?: int8;
    /**
     * Highest possible quality of ingredient that will be accepted. If not provided but `quality_min` is given, it will be set to the highest quality from a quality chain to which `quality_min` belongs. Must belong to the same quality chain as `quality_min` and be equal or better, meaning later in the chain when following {@link QualityPrototype::next | prototype:QualityPrototype::next}.
     */
    quality_max?: QualityID;
    /**
     * Lowest possible quality of ingredient that will be accepted. If not provided but `quality_max` is given, it will be set to the lowest quality from a quality chain to which `quality_max` belongs. When set, if the recipe would require ingredient from a different quality chain (due to quality of the recipe or quality roll), `quality_min` will be used for the quality instead.
     */
    quality_min?: QualityID;
    /**
     * Controls how much spoil percent of this ingredient should influence spoil percent of spoilable products.
     *
     * Must be in range `[0, 1]`.
     */
    spoil_weight?: float;
    type: 'item';
}
/**
 * An item product definition.
 */
interface ItemProductPrototype extends ProductPrototypeBase {
    /**
     * Whether quality roll affects quality of products given. If set to `false`, result of a quality roll will be ignored and an item of quality based on quality of selected recipe will be given.
     *
     * Note: This may not work as expected outside of recipes (e.g. in mining drills).
     */
    affected_by_quality?: boolean;
    /**
     * When set to true, the item produced will be produced fresh (using percent_spoiled) even when ingredients were spoiled.
     *
     * Note: This may not work as expected outside of recipes (e.g. in mining drills).
     */
    always_fresh?: boolean;
    amount?: uint16;
    /**
     * Only loaded, and mandatory if `amount` is not defined.
     *
     * If set to a number that is less than `amount_min`, the game will use `amount_min` instead.
     */
    amount_max?: uint16;
    /**
     * Only loaded, and mandatory if `amount` is not defined.
     */
    amount_min?: uint16;
    /**
     * Probability that a craft will yield one additional product. Also applies to bonus crafts caused by productivity.
     */
    extra_count_fraction?: float;
    /**
     * Amount that should be deducted from any productivity induced bonus crafts.
     *
     * This value can safely be set larger than the maximum expected craft amount, any excess is ignored.
     *
     * This value is ignored when {@link allow_productivity | prototype:RecipePrototype::allow_productivity} is `false`.
     */
    ignored_by_productivity?: uint16;
    /**
     * Amount that should not be included in the item production statistics, typically with a matching ingredient having the same amount set as {@link ignored_by_stats | prototype:ItemIngredientPrototype::ignored_by_stats}.
     *
     * If `ignored_by_stats` is larger than the amount crafted (for instance due to probability) it will instead show as consumed.
     *
     * Products with `ignored_by_stats` defined will not be set as recipe through the circuit network when using the product's item-signal.
     */
    ignored_by_stats?: uint16;
    /**
     * The name of an {@link ItemPrototype | prototype:ItemPrototype}.
     */
    name: ItemID;
    /**
     * Must be >= `0` and < `1`.
     */
    percent_spoiled?: float;
    /**
     * Amount of quality levels up or down this product will be adjusted.
     *
     * This is the difference between the quality of the recipe and the quality of the product. For a vanilla example, when epic is selected for recipe quality, a product with quality change `1` would be legendary quality, not epic.
     *
     * Note: This may not work as expected outside of recipes (e.g. in mining drills).
     */
    quality_change?: int8;
    /**
     * Highest possible quality of item that will be given. If not provided but `quality_min` is given, it will be set to the highest quality from a quality chain to which `quality_min` belongs. Must belong to the same quality chain as `quality_min` and be equal or better, meaning later in the chain when following {@link QualityPrototype::next | prototype:QualityPrototype::next}.
     *
     * Note: If this is used outside of recipes (e.g. by mining drills), setting this to a custom quality chain will discard the quality roll.
     */
    quality_max?: QualityID;
    /**
     * Lowest possible quality of item that will be given. If not provided but `quality_max` is given, it will be set to the lowest quality from a quality chain to which `quality_max` belongs. When set, if the recipe would produce items from a different quality chain (due to quality of the recipe or quality roll), `quality_min` will be used for the quality instead.
     *
     * Note: If this is used outside of recipes (e.g. by mining drills), setting this to a custom quality chain will discard the quality roll.
     */
    quality_min?: QualityID;
    /**
     * When set to true, if the recipe successfully finishes crafting without spoiling, the result is produced fresh (non-spoiled).
     *
     * Note: This may not work as expected outside of recipes (e.g. in mining drills).
     */
    reset_freshness_on_craft?: boolean;
    type: 'item';
}
/**
 * An array containing the following values.
 */
type ItemPrototypeFlags = (/**
 * Whether the logistics areas of roboports should be drawn when holding this item. Used for example by the {@link deconstruction planner | https://wiki.factorio.com/Deconstruction_planner}. The overlay will also be drawn in some instances without this flag enabled.
 */
'draw-logistic-overlay' | /**
 * The logistics areas of roboports are never drawn when holding this item. Can't be used together with `"draw-logistic-overlay"`.
 */
'disable-logistic-overlay' | /**
 * Whether the trash-unrequested feature skips this item.
 */
'excluded-from-trash-unrequested' | /**
 * Whether the rocket passenger feature skips this item when checking lift weight.
 */
'excluded-from-character-lift-weight' | /**
 * Always show the item in selection lists (item filter, logistic request etc.) even when locked recipe for that item is present.
 */
'always-show' | /**
 * Item will not appear in the bonus gui.
 */
'hide-from-bonus-gui' | /**
 * Item will not appear in the tooltips shown when hovering over a burner inventory with the fuel category the item is in.
 */
'hide-from-fuel-tooltip' | /**
 * The item can never be stacked. Additionally, the item does not show an item count when in the cursor. This also prevents the item from stacking in assembling machine input slots, which otherwise can exceed the item stack size if required by the recipe.
 */
'not-stackable' | /**
 * Item will be preferred by construction bots when building the entity specified by the item's {@link place_result | prototype:ItemPrototype::place_result}.
 */
'primary-place-result' | /**
 * Allows the item to be opened by the player, firing the {@link on_mod_item_opened | runtime:on_mod_item_opened} event.
 */
'mod-openable' | /**
 * Item is deleted when removed from the cursor by pressing `Q` ("clear cursor"). Used for example by the copy/paste tools.
 */
'only-in-cursor' | /**
 * Item is able to be spawned by a {@link ShortcutPrototype | prototype:ShortcutPrototype} or {@link CustomInputPrototype | prototype:CustomInputPrototype}.
 */
'spawnable' | 'spoil-result' | /**
 * Controls whether the spoil time ignores the spoil time modifier in the {@link DifficultySettings | runtime:DifficultySettings}.
 */
'ignore-spoil-time-modifier' | 'hide-health-bar-in-world' | 'hide-spoilage-bar-in-world' | 'no-item-on-ground-merging')[];
type ItemStackIndex = uint16;
/**
 * The name of an {@link ItemSubGroup | prototype:ItemSubGroup}.
 * @example ```
"capsule"
```
 * @example ```
"military-equipment"
```
 */
type ItemSubGroupID = string;
/**
 * Item that when placed creates this entity/tile.
 * @example ```
{item = "iron-chest", count = 1}
```
 */
interface ItemToPlace {
    /**
     * How many items are used to place one of this entity/tile. Can't be larger than the stack size of the item.
     */
    count: ItemCountType;
    /**
     * The item used to place this entity/tile.
     */
    item: ItemID;
}
interface KillTipTrigger extends CountBasedTipTrigger {
    /**
     * If this is not set, any damage type will fulfill the trigger condition.
     */
    damage_type?: DamageTypeID;
    entity?: EntityID;
    match_type_only?: boolean;
    type: 'kill';
}
/**
 * Root style: `"label"`
 */
interface LabelStyleSpecification extends BaseStyleSpecification {
    clicked_font_color?: Color;
    disabled_font_color?: Color;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    font_color?: Color;
    game_controller_hovered_font_color?: Color;
    hovered_font_color?: Color;
    parent_hovered_font_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_highlight_error_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_highlight_ok_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_highlight_warning_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_setting?: RichTextSetting;
    /**
     * Required on the root style.
     */
    single_line?: boolean;
    type: 'label_style';
    underlined?: boolean;
}
interface LaboratoryProductivityModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'laboratory-productivity';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface LaboratorySpeedModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'laboratory-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
type LayeredSound = {
    layers: Sound[];
} | Sound;
type LayeredSprite = {
    render_layer: RenderLayer;
} | LayeredSprite[];
/**
 * Sprites for the 4 major directions of the entity. If this is loaded as a single LayeredSprite, it applies to all directions.
 */
type LayeredSprite4Way = {
    east: LayeredSprite;
    north: LayeredSprite;
    south: LayeredSprite;
    west: LayeredSprite;
} | LayeredSprite;
type LayeredSpriteVariations = LayeredSprite[];
/**
 * Specifies a light source. This is loaded either as a single light source or as an array of light sources.
 * @example ```
-- The light of the orange state of the rail signal
orange_light = {intensity = 0.2, size = 4, color={r=1, g=0.5}}
```
 * @example ```
-- The front lights of the car
light =
{
  {
    type = "oriented",
    minimum_darkness = 0.3,
    picture =
    {
      filename = "__core__/graphics/light-cone.png",
      priority = "extra-high",
      flags = { "light" },
      scale = 2,
      width = 200,
      height = 200
    },
    shift = {-0.6, -14},
    size = 2,
    intensity = 0.6,
    color = {r = 0.92, g = 0.77, b = 0.3}
  },
  {
    type = "oriented",
    minimum_darkness = 0.3,
    picture =
    {
      filename = "__core__/graphics/light-cone.png",
      priority = "extra-high",
      flags = { "light" },
      scale = 2,
      width = 200,
      height = 200
    },
    shift = {0.6, -14},
    size = 2,
    intensity = 0.6,
    color = {r = 0.92, g = 0.77, b = 0.3}
  }
}
```
 */
type LightDefinition = {
    add_perspective?: boolean;
    /**
     * Color of the light.
     */
    color?: Color;
    flicker_interval?: uint8;
    flicker_max_modifier?: float;
    flicker_min_modifier?: float;
    /**
     * Brightness of the light in the range `[0, 1]`, where `0` is no light and `1` is the maximum light.
     */
    intensity: float;
    minimum_darkness?: float;
    /**
     * Offsets tick used to calculate flicker by position hash. Useful to desynchronize flickering of multiple stationary lights.
     */
    offset_flicker?: boolean;
    /**
     * Only loaded, and mandatory if `type` is `"oriented"`.
     */
    picture?: Sprite;
    /**
     * Only loaded if `type` is `"oriented"`.
     */
    rotation_shift?: RealOrientation;
    shift?: Vector;
    /**
     * The radius of the light in tiles. Note that the light gets darker near the edges, so the effective size of the light will appear to be smaller.
     */
    size: float;
    source_orientation_offset?: RealOrientation;
    type?: 'basic' | 'oriented';
} | {
    add_perspective?: boolean;
    /**
     * Color of the light.
     */
    color?: Color;
    flicker_interval?: uint8;
    flicker_max_modifier?: float;
    flicker_min_modifier?: float;
    /**
     * Brightness of the light in the range `[0, 1]`, where `0` is no light and `1` is the maximum light.
     */
    intensity: float;
    minimum_darkness?: float;
    /**
     * Offsets tick used to calculate flicker by position hash. Useful to desynchronize flickering of multiple stationary lights.
     */
    offset_flicker?: boolean;
    /**
     * Only loaded, and mandatory if `type` is `"oriented"`.
     */
    picture?: Sprite;
    /**
     * Only loaded if `type` is `"oriented"`.
     */
    rotation_shift?: RealOrientation;
    shift?: Vector;
    /**
     * The radius of the light in tiles. Note that the light gets darker near the edges, so the effective size of the light will appear to be smaller.
     */
    size: float;
    source_orientation_offset?: RealOrientation;
    type?: 'basic' | 'oriented';
}[];
/**
 * Specifies the light flicker. Note that this defaults to "showing a white light" instead of the usually expected "showing nothing".
 */
interface LightFlickeringDefinition {
    border_fix_speed?: float;
    /**
     * Color of the light.
     */
    color?: Color;
    derivation_change_deviation?: float;
    derivation_change_frequency?: float;
    light_intensity_to_size_coefficient?: float;
    /**
     * Brightness of the light in the range `[0, 1]` where `0` is no light and `1` is the maximum light.
     */
    maximum_intensity?: float;
    /**
     * Brightness of the light in the range `[0, 1]` where `0` is no light and `1` is the maximum light.
     */
    minimum_intensity?: float;
    /**
     * The radius of the light in tiles. Note, that the light gets darker near the edges, so the effective size of the light seems to be smaller.
     */
    minimum_light_size?: float;
}
interface LightProperties {
    color?: Color;
    direction?: Vector3D;
}
interface LightningGraphicsSet {
    attractor_hit_animation?: Animation;
    bolt_detail_level?: uint8;
    bolt_half_width?: float;
    bolt_midpoint_variance?: float;
    cloud_background?: Animation;
    /**
     * Must be less than or equal to `bolt_detail_level`.
     */
    cloud_detail_level?: uint8;
    cloud_fork_orientation_variance?: float;
    /**
     * Cannot be 255.
     */
    cloud_forks?: uint8;
    explosion?: AnimationVariations;
    /**
     * Cannot be 1.
     */
    fork_intensity_multiplier?: float;
    fork_orientation_variance?: float;
    ground_streamer_variance?: float;
    ground_streamers?: Animation[];
    light?: LightDefinition;
    max_bolt_offset?: float;
    max_fork_probability?: float;
    max_ground_streamer_distance?: float;
    max_relative_fork_length?: float;
    min_ground_streamer_distance?: float;
    min_relative_fork_length?: float;
    relative_cloud_fork_length?: float;
    /**
     * If not empty, enables the lightning shader.
     */
    shader_configuration?: LightningShaderConfiguration[];
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface LightningPriorityRule extends LightningRuleBaseBase {
    priority_bonus: int32;
}
interface LightningProperties {
    exemption_rules?: LightningRuleBase[];
    /**
     * Must be in range `[0, 1]`.
     */
    lightning_multiplier_at_day?: double;
    /**
     * Must be in range `[0, 1]`.
     */
    lightning_multiplier_at_night?: double;
    /**
     * Cannot be an empty array. Names of {@link lightning entities | prototype:LightningPrototype}.
     */
    lightning_types: EntityID[];
    /**
     * Icon to render on top of entities that are endangered by lightning. When not provided, a {@link UtilitySprites::lightning_warning_icon | prototype:UtilitySprites::lightning_warning_icon} will be used instead.
     */
    lightning_warning_icon?: Sprite;
    lightnings_per_chunk_per_tick: double;
    /**
     * When set, value of that surface property will be used as an additional multiplier to the lightning frequency.
     *
     * Value of that surface property is divided by {@link default_value | prototype:SurfacePropertyPrototype::default_value} which means a default value must be positive (cannot be 0). When surface property has value at default, then this additional multiplier has value of 1.
     */
    multiplier_surface_property?: SurfacePropertyID;
    priority_rules?: LightningPriorityRule[];
    search_radius: double;
}
interface LightningRuleBaseBase {
    string: string;
    type: string;
}
interface LightningShaderConfiguration {
    color: Color;
    distortion: float;
    power: float;
    thickness: float;
}
interface LimitChestTipTrigger extends CountBasedTipTrigger {
    type: 'limit-chest';
}
/**
 * Root style: `"line"`
 */
interface LineStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    border?: BorderImageSet;
    type: 'line_style';
}
/**
 * @example ```
action =
{
  type = "line",
  range = 25,
  width = 0.5,

  range_effects =
  {
    type = "create-explosion",
    entity_name = "railgun-beam"
  },

  action_delivery =
  {
    type = "instant",
    target_effects =
    {
      type = "damage",
      damage = { amount = 100, type = "physical"}
    }
  }
}
```
 */
interface LineTriggerItem extends TriggerItem {
    range: double;
    range_effects?: TriggerEffect;
    type: 'line';
    width: double;
}
interface LinkedBeltStructure {
    back_patch?: Sprite4Way;
    direction_in?: Sprite4Way;
    direction_in_side_loading?: Sprite4Way;
    direction_out?: Sprite4Way;
    direction_out_side_loading?: Sprite4Way;
    front_patch?: Sprite4Way;
}
/**
 * The internal name of a game control (key binding).
 */
type LinkedGameControl = 'move-up' | 'move-down' | 'move-left' | 'move-right' | 'alternative-gui-move-up' | 'alternative-gui-move-down' | 'alternative-gui-move-left' | 'alternative-gui-move-right' | 'open-character-gui' | 'open-gui' | 'confirm-gui' | 'toggle-free-cursor' | 'mine' | 'build' | 'build-ghost' | 'super-forced-build' | 'clear-cursor' | 'pipette' | 'rotate' | 'reverse-rotate' | 'flip-horizontal' | 'flip-vertical' | 'pick-items' | 'drop-cursor' | 'show-info' | 'hide-tall-entities' | 'shoot-enemy' | 'shoot-selected' | 'next-weapon' | 'toggle-driving' | 'zoom-in' | 'zoom-out' | 'use-item' | 'alternative-use-item' | 'toggle-console' | 'copy-entity-settings' | 'paste-entity-settings' | 'controller-gui-logistics-tab' | 'controller-gui-character-tab' | 'controller-gui-crafting-tab' | 'toggle-rail-layer' | 'select-for-blueprint' | 'select-for-cancel-deconstruct' | 'select-for-super-forced-deconstruct' | 'reverse-select' | 'alt-reverse-select' | 'deselect' | 'cycle-blueprint-forwards' | 'cycle-blueprint-backwards' | 'focus-search' | 'larger-terrain-building-area' | 'smaller-terrain-building-area' | 'remove-pole-cables' | 'build-with-obstacle-avoidance' | 'add-station' | 'add-temporary-station' | 'rename-all' | 'fast-wait-condition' | 'drag-map' | 'move-tag' | 'place-in-chat' | 'place-ping' | 'pin' | 'activate-tooltip' | 'next-surface' | 'previous-surface' | 'cycle-quality-up' | 'cycle-quality-down' | 'scroll-tooltip-up' | 'scroll-tooltip-down' | 'visualize-entity-fluid-segments' | 'craft' | 'craft-5' | 'craft-all' | 'cancel-craft' | 'cancel-craft-5' | 'cancel-craft-all' | 'pick-item' | 'stack-transfer' | 'inventory-transfer' | 'fast-entity-transfer' | 'cursor-split' | 'stack-split' | 'inventory-split' | 'fast-entity-split' | 'toggle-filter' | 'open-item' | 'copy-inventory-filter' | 'paste-inventory-filter' | 'show-quick-panel' | 'next-quick-panel-page' | 'previous-quick-panel-page' | 'next-quick-panel-tab' | 'previous-quick-panel-tab' | 'rotate-active-quick-bars' | 'next-active-quick-bar' | 'previous-active-quick-bar' | 'quick-bar-button-1' | 'quick-bar-button-2' | 'quick-bar-button-3' | 'quick-bar-button-4' | 'quick-bar-button-5' | 'quick-bar-button-6' | 'quick-bar-button-7' | 'quick-bar-button-8' | 'quick-bar-button-9' | 'quick-bar-button-10' | 'quick-bar-button-1-secondary' | 'quick-bar-button-2-secondary' | 'quick-bar-button-3-secondary' | 'quick-bar-button-4-secondary' | 'quick-bar-button-5-secondary' | 'quick-bar-button-6-secondary' | 'quick-bar-button-7-secondary' | 'quick-bar-button-8-secondary' | 'quick-bar-button-9-secondary' | 'quick-bar-button-10-secondary' | 'action-bar-select-page-1' | 'action-bar-select-page-2' | 'action-bar-select-page-3' | 'action-bar-select-page-4' | 'action-bar-select-page-5' | 'action-bar-select-page-6' | 'action-bar-select-page-7' | 'action-bar-select-page-8' | 'action-bar-select-page-9' | 'action-bar-select-page-10' | 'copy' | 'cut' | 'paste' | 'cycle-clipboard-forwards' | 'cycle-clipboard-backwards' | 'undo' | 'redo' | 'toggle-menu' | 'toggle-map' | 'close-menu' | 'open-technology-gui' | 'production-statistics' | 'logistic-networks' | 'toggle-blueprint-library' | 'open-trains-gui' | 'open-factoriopedia' | 'back' | 'forward' | 'pause-game' | 'confirm-message' | 'previous-mod' | 'connect-train' | 'disconnect-train' | 'submit-feedback' | 'editor-next-variation' | 'editor-previous-variation' | 'editor-clone-item' | 'editor-delete-item' | 'editor-toggle-pause' | 'editor-tick-once' | 'editor-speed-up' | 'editor-speed-down' | 'editor-reset-speed' | 'editor-set-clone-brush-source' | 'editor-set-clone-brush-destination' | 'editor-switch-to-surface' | 'editor-remove-scripting-object' | 'debug-toggle-atlas-gui' | 'debug-toggle-gui-visibility' | 'debug-toggle-debug-settings' | 'debug-toggle-basic' | 'debug-reset-zoom' | 'debug-reset-zoom-2x' | 'toggle-gui-debug' | 'toggle-gui-style-view' | 'toggle-gui-shadows' | 'toggle-gui-glows' | 'open-prototypes-gui' | 'open-prototype-explorer-gui' | 'increase-ui-scale' | 'decrease-ui-scale' | 'reset-ui-scale' | 'slash-editor' | 'toggle-entity' | 'next-player-in-replay' | 'move-blueprint-absolute-grid-up' | 'move-blueprint-absolute-grid-down' | 'move-blueprint-absolute-grid-left' | 'move-blueprint-absolute-grid-right' | 'move-blueprint-entities-up' | 'move-blueprint-entities-down' | 'move-blueprint-entities-left' | 'move-blueprint-entities-right' | 'toggle-blueprint-snap-to-grid' | 'play-next-track' | 'play-previous-track' | 'pause-resume-music' | /**
 * Indicates no linked game control.
 */
'';
/**
 * Root style: `"list_box"`
 */
interface ListBoxStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    item_style?: ButtonStyleSpecification;
    /**
     * Required on the root style.
     */
    scroll_pane_style?: ScrollPaneStyleSpecification;
    type: 'list_box_style';
}
interface LoaderStructure {
    back_patch?: Sprite4Way;
    direction_in?: Sprite4Way;
    direction_out?: Sprite4Way;
    front_patch?: Sprite4Way;
    frozen_patch_in?: Sprite4Way;
    frozen_patch_out?: Sprite4Way;
}
/**
 * Localised strings are a way to support translation of in-game text. They offer a language-independent code representation of the text that should be shown to players.
 *
 * It is an array where the first element is the key and the remaining elements are parameters that will be substituted for placeholders in the template designated by the key.
 *
 * The key identifies the string template. For example, `"gui-alert-tooltip.attack"` (for the template `"__1__ objects are being damaged"`; see the file `data/core/locale/en.cfg`). In the settings and prototype stages, this key cannot be longer than 200 characters.
 *
 * The template can contain placeholders such as `__1__` or `__2__`. These will be replaced by the respective parameter in the LocalisedString. The parameters themselves can be other localised strings, which will be processed recursively in the same fashion. Localised strings can not be recursed deeper than 20 levels and can not have more than 20 parameters.
 *
 * There are two special flags for the localised string, indicated by the key being a particular string. First, if the key is the empty string (`""`), then all parameters will be concatenated (after processing, if any are localised strings themselves). Second, if the key is a question mark (`"?"`), then the first valid parameter will be used. A parameter can be invalid if its name doesn't match any string template. If no parameters are valid, the last one is returned. This is useful to implement a fallback for missing locale templates.
 *
 * Furthermore, when an API function expects a localised string, it will also accept a regular string (i.e. not a table) which will not be translated. In the settings and prototype stages, this string cannot be longer than 200 characters.
 *
 * See {@link Tutorial:Localisation | https://wiki.factorio.com/Tutorial:Localisation} for more information.
 * @example ```
-- In the English translation, this will result in "No ammo"; in the Czech translation, it will result in "Bez munice":
localised_description = {"description.no-ammo"}
-- The "description.no-ammo" template contains no placeholders, so no further parameters are necessary.
```
 * @example ```
-- In the English translation, this will result in "80 hitpoints"; in the Japanese one, it will result in "80 HP":
localised_description = {"description.hitpoints", tostring(80)}
```
 * @example ```
-- This will result in "hello" in all translations:
localised_description = {"", "hello"}
```
 * @example ```
-- This will result in "Iron plate: 60" in the English translation and "Eisenplatte: 60" in the German translation.
localised_description = {"", {"item-name.iron-plate"}, ": ", tostring(60)}
```
 * @example ```
-- As an example of a localised string with fallback, consider this:
{"?", {"", {"entity-description.furnace"}, "\n"}, {"item-description.furnace"}, "optional fallback"}
-- If "entity-description.furnace" exists, it is concatenated with "\n" and returned. Otherwise, if
-- "item-description.furnace" exists, it is returned as-is. Otherwise, "optional fallback" is returned. If this
-- value wasn't specified, the translation result would be "Unknown key: 'item-description.furnace'".
```
 */
type LocalisedString = string | LocalisedString[];
type LogisticFilterIndex = uint16;
type LogisticMode = 'active-provider' | 'passive-provider' | 'requester' | 'storage' | 'buffer';
interface LowPowerTipTrigger extends CountBasedTipTrigger {
    type: 'low-power';
}
interface MainSound {
    activity_to_speed_modifiers?: ActivityMatchingModifiers;
    activity_to_volume_modifiers?: ActivityMatchingModifiers;
    /**
     * Can't be used when `match_progress_to_activity` is `true`.
     */
    fade_in_ticks?: uint32;
    /**
     * Can't be used when `match_progress_to_activity` is `true`.
     */
    fade_out_ticks?: uint32;
    /**
     * Unused when {@link WorkingSound::persistent | prototype:WorkingSound::persistent} is `true`.
     */
    match_progress_to_activity?: boolean;
    match_speed_to_activity?: boolean;
    match_volume_to_activity?: boolean;
    /**
     * The `sound` is played when the entity has one the specified direction.
     *
     * Unused when {@link WorkingSound::persistent | prototype:WorkingSound::persistent} is `true`.
     */
    play_for_directions?: defines.direction[];
    /**
     * Array of {@link WorkingVisualisation::name | prototype:WorkingVisualisation::name}s, individual names cannot be empty.
     *
     * The `sound` is played when at least one of the specified working visualisations is drawn.
     *
     * Unused when {@link WorkingSound::persistent | prototype:WorkingSound::persistent} is `true`.
     */
    play_for_working_visualisations?: string[];
    /**
     * Modifies how often the sound is played.
     *
     * Silently clamped to the [0.0, 1.0] range.
     *
     * Unused when {@link WorkingSound::persistent | prototype:WorkingSound::persistent} is `true`.
     * @example ```
    probability = 1 / (3 * 60) -- average pause between the sound is 3 seconds
    ```
     */
    probability?: double;
    /**
     * Cannot be empty.
     */
    sound?: Sound;
    /**
     * Only used if {@link WorkingSound::persistent | prototype:WorkingSound::persistent} is `true`.
     */
    volume_smoothing_window_size?: uint32;
}
/**
 * Triggered when the player manually moves item with the cursor, *without* using shortcuts such as entity transfer or stack split.
 */
interface ManualTransferTipTrigger extends CountBasedTipTrigger {
    type: 'manual-transfer';
}
interface ManualWireDragTipTrigger extends CountBasedTipTrigger {
    match_type_only?: boolean;
    source?: EntityID;
    target?: EntityID;
    type: 'manual-wire-drag';
    wire_type?: 'red' | 'green' | 'copper';
}
interface MapGenPreset {
    /**
     * If any setting is not set, it will use the default values.
     */
    advanced_settings?: AdvancedMapGenSettings;
    /**
     * If any setting is not set, it will use the default values.
     */
    basic_settings?: MapGenSettings;
    /**
     * Whether this is the default preset. If `true`, this preset may not have any other properties besides this and order.
     *
     * If no MapGenPreset has `default = true`, the preset selector will have a blank preset label, with default settings. The "blank" preset goes away when another preset is selected.
     */
    default?: boolean;
    /**
     * Specifies the ordering in the {@link map generator GUI | https://wiki.factorio.com/Map_generator}.
     */
    order: Order;
}
interface MapGenPresetAsteroidSettings {
    max_ray_portals_expanded_per_tick?: uint32;
    spawning_rate?: double;
}
interface MapGenPresetDifficultySettings {
    technology_price_multiplier?: double;
}
interface MapGenPresetEnemyEvolutionSettings {
    /**
     * Percentual increase in the evolution factor for every destroyed spawner
     */
    destroy_factor?: double;
    enabled?: boolean;
    /**
     * Percentual increase in the evolution factor for 1 pollution unit
     */
    pollution_factor?: double;
    /**
     * Percentual increase in the evolution factor for every second (60 ticks)
     */
    time_factor?: double;
}
interface MapGenPresetEnemyExpansionSettings {
    /**
     * Cooldown in ticks for dispatching units when building bases.
     */
    build_base_unit_dispatch_cooldown?: uint32;
    enabled?: boolean;
    /**
     * Factor by which the evolution factor influences the size of the settler group
     */
    evolution_group_size_factor?: double;
    /**
     * In ticks.
     */
    max_expansion_cooldown?: uint32;
    /**
     * Distance in chunks from the furthest base around. This prevents expansions from reaching too far into the player's territory.
     */
    max_expansion_distance?: uint32;
    /**
     * Ticks to expand to a single position for a base is used. Cooldown is calculated as follows: `cooldown = lerp(max_expansion_cooldown, min_expansion_cooldown, -e^2 + 2 * e)` where `lerp` is the linear interpolation function, and e is the current evolution factor.
     */
    min_expansion_cooldown?: uint32;
    /**
     * Distance in chunks from the furthest base around to prevent expansions from being too close to existing bases.
     */
    min_expansion_distance?: uint32;
    settler_group_max_size?: uint32;
    /**
     * Size of the group that goes to build new base (the game interpolates between min size and max size based on evolution factor).
     */
    settler_group_min_size?: uint32;
}
/**
 * The pollution settings, the values are for 60 ticks (1 second).
 */
interface MapGenPresetPollutionSettings {
    /**
     * Must be >= 0.1. Also known as absorption modifier.
     */
    ageing?: double;
    /**
     * Must be <= 0.25. Amount that is diffused to neighboring chunks.
     */
    diffusion_ratio?: double;
    enabled?: boolean;
    /**
     * Must be >= 0.1.
     */
    enemy_attack_pollution_consumption_modifier?: double;
    min_pollution_to_damage_trees?: double;
    pollution_restored_per_tree_damage?: double;
}
interface MapGenSettings {
    autoplace_controls?: Record<AutoplaceControlID, FrequencySizeRichness>;
    /**
     * Each setting in this table maps the string type to the settings for that type.
     */
    autoplace_settings?: Record<'entity' | 'tile' | 'decorative', AutoplaceSettings>;
    cliff_settings?: CliffPlacementSettings;
    /**
     * Whether undefined `autoplace_controls` should fall back to the default controls or not.
     */
    default_enable_all_autoplace_controls?: boolean;
    /**
     * Height of the map in tiles. Silently limited to 2 000 000, ie. +/- 1 million tiles from the center in both directions.
     */
    height?: uint32;
    /**
     * If true, enemy creatures will not naturally spawn from spawners, map gen, or trigger effects.
     */
    no_enemies_mode?: boolean;
    /**
     * If true, enemy creatures will not attack unless the player first attacks them.
     */
    peaceful_mode?: boolean;
    /**
     * Map of property name (`"elevation"`, etc) to name of noise expression that will provide it. Entries may be omitted. A notable usage is changing autoplace behavior of an entity based on the preset, which cannot be read from a noise expression.
     */
    property_expression_names?: Record<string, string | boolean | double>;
    /**
     * Map of property name (`"elevation"`, etc) to a runtime-parsed noise expression, e.g. `"elevation_lakes - 10"`. Entries may be omitted. A property present in `property_expressions` takes precedence over `property_expression_names`.
     */
    property_expressions?: Record<string, NoiseExpression>;
    /**
     * Read by the game, but not used or set in the GUI.
     */
    seed?: uint32;
    /**
     * Size of the starting area. The starting area only effects enemy placement, and has no effect on resources.
     */
    starting_area?: MapGenSize;
    /**
     * Array of the positions of the starting areas.
     */
    starting_points?: MapPosition[];
    territory_settings?: TerritorySettings;
    /**
     * Width of the map in tiles. Silently limited to 2 000 000, ie. +/- 1 million tiles from the center in both directions.
     */
    width?: uint32;
}
/**
 * A floating point number specifying an amount.
 *
 * For backwards compatibility, MapGenSizes can also be specified as a string, which will be converted to a number (when queried, a number will always be returned).
 *
 * The map generation algorithm officially supports the range of values the in-game map generation screen shows (specifically `0` and values from `1/6` to `6`). Values outside this range are not guaranteed to work as expected.
 */
type MapGenSize = /**
 * Specifying a map gen dimension.
 */
float | /**
 * equivalent to `0`.
 */
'none' | /**
 * equivalent to `1/2`.
 */
'very-low' | /**
 * equivalent to `1/2`.
 */
'very-small' | /**
 * equivalent to `1/2`.
 */
'very-poor' | /**
 * equivalent to `1/sqrt(2)`.
 */
'low' | /**
 * equivalent to `1/sqrt(2)`.
 */
'small' | /**
 * equivalent to `1/sqrt(2)`.
 */
'poor' | /**
 * equivalent to `1`.
 */
'normal' | /**
 * equivalent to `1`.
 */
'medium' | /**
 * equivalent to `1`.
 */
'regular' | /**
 * equivalent to `sqrt(2)`.
 */
'high' | /**
 * equivalent to `sqrt(2)`.
 */
'big' | /**
 * equivalent to `sqrt(2)`.
 */
'good' | /**
 * equivalent to `2`.
 */
'very-high' | /**
 * equivalent to `2`.
 */
'very-big' | /**
 * equivalent to `2`.
 */
'very-good';
interface MapLocation {
    /**
     * Direction this connection point will be facing to.
     */
    direction: defines.direction;
    /**
     * Position relative to entity's position where the connection point will be located at.
     */
    position: MapPosition;
}
/**
 * Coordinates of a tile in a map. Positive x goes towards east, positive y goes towards south, and x is the first dimension in the array format.
 *
 * The coordinates are stored as a fixed-size 32 bit integer, with 8 bits reserved for decimal precision, meaning the smallest value step is `1/2^8 = 0.00390625` tiles.
 * @example ```
-- Explicit definition
{x = 5.5, y = 2}
{y = 2.25, x = 5.125}
```
 * @example ```
-- Shorthand
{1.625, 2.375}
```
 */
type MapPosition = {
    x: double;
    y: double;
} | [
    double,
    double
];
/**
 * `math.huge` represents the maximum possible tick.
 */
type MapTick = uint64;
type MaterialAmountType = double;
/**
 * Used by {@link TilePrototype | prototype:TilePrototype}.
 */
interface MaterialTextureParameters {
    /**
     * Frame count.
     */
    count: uint32;
    /**
     * Once the specified number of pictures is loaded, other pictures are loaded on other line. This is to allow having longer animations in matrix, to input files with too high width. The game engine limits the width of any input files to 8192px, so it is compatible with most graphics cards. 0 means that all the pictures are in one horizontal line.
     */
    line_length?: uint32;
    picture: FileName;
    scale?: float;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    y?: SpriteSizeType;
}
/**
 * A string that represents a math expression. The expression parser recognizes four basic token types (with their regex):
 *
 * - Whitespace: `[ \n\r\t]*`
 *
 * - Number: `(0x[0-9a-f]+|([0-9]+\.?[0-9]*|\.[0-9]+)(e-?[0-9]+)?)` (e.g. `3.2`, `100`, `.6`, `4.2e-5`, `0x2a5f`). Supports hexadecimal input and scientific notation for decimal numbers.
 *
 * - Operator: `+`, `-`, `*`, `/`, `^`, and `()` for brackets, which may be nested.
 *
 * - Identifier: The functions listed below and any variables listed where the expression is used.
 *
 * Identifiers are used to name functions and variables, which result in or represent numbers. The following functions are always available:
 *
 * - `abs(value)`: Returns absolute value of the given argument; i.e. if the argument is negative, it is inverted.
 *
 * - `log2(value)`: Returns a binary logarithm of the given value.
 *
 * - `sign(value)`: Returns `-1` for negative numbers, `0` for zero (regardless of sign), `1` for positive numbers
 *
 * - `max(value1, value2, ...)`: Returns the greater of the given values. Supports between 2 and 255 arguments.
 *
 * - `min(value1, value2, ...)`: Returns the smaller of the given values. Supports between 2 and 255 arguments.
 *
 * The property where the expression is used may provide variables. For example in {@link TechnologyUnit::count_formula | prototype:TechnologyUnit::count_formula} `L` and `l` may be used for the technology level.
 *
 * The formula is executed following the {@link BODMAS | https://en.wikipedia.org/wiki/Order_of_operations#Conventional_order} order (also known as PEMDAS).
 * @example ```
"2500 * (L - 3)"
```
 * @example ```
"(4e5 * (abs(speed) + 10.5)) / weight"
```
 */
type MathExpression = string;
interface MaxCargoBayUnloadingDistanceModifier extends SimpleModifier {
    type: 'max-cargo-bay-unloading-distance';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface MaxFailedAttemptsPerTickPerConstructionQueueModifier extends SimpleModifier {
    type: 'max-failed-attempts-per-tick-per-construction-queue';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface MaxSuccessfulAttemptsPerTickPerConstructionQueueModifier extends SimpleModifier {
    type: 'max-successful-attempts-per-tick-per-construction-queue';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface MaximumFollowingRobotsCountModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'maximum-following-robots-count';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * The mining properties of objects. For formulas for the mining time, see {@link mining | https://wiki.factorio.com/Mining}.
 * @example ```
minable = { mining_time = 0.55, result = "wood", count = 4, mining_particle = "wooden-particle" }
```
 * @example ```
minable =
{
  mining_time = 1,
  results =
  {
    {
      type = "fluid",
      name = "crude-oil",
      amount = 10
    }
  }
}
```
 */
interface MinableProperties {
    /**
     * Only loaded if `results` is not defined.
     *
     * How many of result are dropped.
     */
    count?: uint16;
    /**
     * The amount of fluid that is used up when this object is mined. If this is > 0, this object cannot be mined by hand.
     */
    fluid_amount?: FluidAmount;
    include_in_show_counts?: boolean;
    /**
     * Name of a {@link ParticlePrototype | prototype:ParticlePrototype}. Which set of particles to use.
     */
    mining_particle?: ParticleID;
    /**
     * How many seconds are required to mine this object at 1 mining speed.
     */
    mining_time: double;
    mining_trigger?: Trigger;
    /**
     * Name of a {@link FluidPrototype | prototype:FluidPrototype}. The fluid that is used up when this object is mined.
     */
    required_fluid?: FluidID;
    /**
     * Only loaded if `results` is not defined.
     *
     * Which item is dropped when this is mined. Cannot be empty. If you want the entity to not be minable, don't specify the minable properties, if you want it to be minable with no result item, don't specify the result at all.
     */
    result?: ItemID;
    /**
     * The items or fluids that are returned when this object is mined.
     */
    results?: ProductPrototype[];
    transfer_entity_health_to_products?: boolean;
}
interface MineEntityTechnologyTrigger {
    /**
     * Must contain at least 1 element. The trigger is considered fulfilled if at least one of these entities is mined.
     */
    entities: EntityID[];
    type: 'mine-entity';
}
interface MineItemByRobotTipTrigger extends CountBasedTipTrigger {
    type: 'mine-item-by-robot';
}
/**
 * Root style: `"minimap"`
 */
interface MinimapStyleSpecification extends EmptyWidgetStyleSpecificationBase {
    type: 'minimap_style';
}
/**
 * Used by {@link MiningDrillPrototype | prototype:MiningDrillPrototype}.
 */
interface MiningDrillGraphicsSet extends WorkingVisualisations {
    animation_progress?: float;
    drilling_vertical_movement_duration?: uint16;
    frozen_patch?: Sprite4Way;
    reset_animation_when_frozen?: boolean;
    /**
     * Only loaded if this graphics set is used in a property called `graphics_set`, refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface MiningDrillProductivityBonusModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'mining-drill-productivity-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface MiningWithFluidModifier extends BoolModifier {
    type: 'mining-with-fluid';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * The user-set value of a startup {@link mod setting | https://wiki.factorio.com/Tutorial:Mod_settings}.
 */
interface ModSetting {
    /**
     * The value of the mod setting. The type depends on the kind of setting.
     */
    value: int32 | double | boolean | string | Color;
}
/**
 * The effect that is applied when a {@link TechnologyPrototype | prototype:TechnologyPrototype} is researched.
 *
 * Loaded as one of the {@link BaseModifier | prototype:BaseModifier} extensions, based on the value of the `type` key.
 */
type Modifier = /**
 * Loaded when the `type` is `"inserter-stack-size-bonus"`.
 */
InserterStackSizeBonusModifier | /**
 * Loaded when the `type` is `"bulk-inserter-capacity-bonus"`.
 */
BulkInserterCapacityBonusModifier | /**
 * Loaded when the `type` is `"laboratory-speed"`.
 */
LaboratorySpeedModifier | /**
 * Loaded when the `type` is `"character-logistic-trash-slots"`.
 */
CharacterLogisticTrashSlotsModifier | /**
 * Loaded when the `type` is `"maximum-following-robots-count"`.
 */
MaximumFollowingRobotsCountModifier | /**
 * Loaded when the `type` is `"worker-robot-speed"`.
 */
WorkerRobotSpeedModifier | /**
 * Loaded when the `type` is `"worker-robot-storage"`.
 */
WorkerRobotStorageModifier | /**
 * Loaded when the `type` is `"turret-attack"`.
 */
TurretAttackModifier | /**
 * Loaded when the `type` is `"ammo-damage"`.
 */
AmmoDamageModifier | /**
 * Loaded when the `type` is `"give-item"`.
 */
GiveItemModifier | /**
 * Loaded when the `type` is `"gun-speed"`.
 */
GunSpeedModifier | /**
 * Loaded when the `type` is `"unlock-recipe"`.
 */
UnlockRecipeModifier | /**
 * Loaded when the `type` is `"character-crafting-speed"`.
 */
CharacterCraftingSpeedModifier | /**
 * Loaded when the `type` is `"character-mining-speed"`.
 */
CharacterMiningSpeedModifier | /**
 * Loaded when the `type` is `"character-running-speed"`.
 */
CharacterRunningSpeedModifier | /**
 * Loaded when the `type` is `"character-build-distance"`.
 */
CharacterBuildDistanceModifier | /**
 * Loaded when the `type` is `"character-item-drop-distance"`.
 */
CharacterItemDropDistanceModifier | /**
 * Loaded when the `type` is `"character-reach-distance"`.
 */
CharacterReachDistanceModifier | /**
 * Loaded when the `type` is `"character-resource-reach-distance"`.
 */
CharacterResourceReachDistanceModifier | /**
 * Loaded when the `type` is `"character-item-pickup-distance"`.
 */
CharacterItemPickupDistanceModifier | /**
 * Loaded when the `type` is `"character-loot-pickup-distance"`.
 */
CharacterLootPickupDistanceModifier | /**
 * Loaded when the `type` is `"character-inventory-slots-bonus"`.
 */
CharacterInventorySlotsBonusModifier | /**
 * Loaded when the `type` is `"deconstruction-time-to-live"`.
 */
DeconstructionTimeToLiveModifier | /**
 * Loaded when the `type` is `"max-failed-attempts-per-tick-per-construction-queue"`.
 */
MaxFailedAttemptsPerTickPerConstructionQueueModifier | /**
 * Loaded when the `type` is `"max-successful-attempts-per-tick-per-construction-queue"`.
 */
MaxSuccessfulAttemptsPerTickPerConstructionQueueModifier | /**
 * Loaded when the `type` is `"character-health-bonus"`.
 */
CharacterHealthBonusModifier | /**
 * Loaded when the `type` is `"mining-drill-productivity-bonus"`.
 */
MiningDrillProductivityBonusModifier | /**
 * Loaded when the `type` is `"train-braking-force-bonus"`.
 */
TrainBrakingForceBonusModifier | /**
 * Loaded when the `type` is `"worker-robot-battery"`.
 */
WorkerRobotBatteryModifier | /**
 * Loaded when the `type` is `"laboratory-productivity"`.
 */
LaboratoryProductivityModifier | /**
 * Loaded when the `type` is `"follower-robot-lifetime"`.
 */
FollowerRobotLifetimeModifier | /**
 * Loaded when the `type` is `"artillery-range"`.
 */
ArtilleryRangeModifier | /**
 * Loaded when the `type` is `"nothing"`.
 */
NothingModifier | /**
 * Loaded when the `type` is `"character-logistic-requests"`.
 */
CharacterLogisticRequestsModifier | /**
 * Loaded when the `type` is `"vehicle-logistics"`.
 */
VehicleLogisticsModifier | /**
 * Loaded when the `type` is `"unlock-space-location"`.
 */
UnlockSpaceLocationModifier | /**
 * Loaded when the `type` is `"unlock-quality"`.
 */
UnlockQualityModifier | /**
 * Loaded when the `type` is `"unlock-space-platforms"`.
 */
SpacePlatformsModifier | /**
 * Loaded when the `type` is `"unlock-travel-to-space-platforms"`
 */
TravelToSpacePlatformsModifier | /**
 * Loaded when the `type` is `"unlock-circuit-network"`.
 */
CircuitNetworkModifier | /**
 * Loaded when the `type` is `"cargo-landing-pad-count"`.
 */
CargoLandingPadLimitModifier | /**
 * Loaded when the `type` is `"max-cargo-bay-unloading-distance"`.
 */
MaxCargoBayUnloadingDistanceModifier | /**
 * Loaded when the `type` is `"change-recipe-productivity"`.
 */
ChangeRecipeProductivityModifier | /**
 * Loaded when the `type` is `"cliff-deconstruction-enabled"`.
 */
CliffDeconstructionEnabledModifier | /**
 * Loaded when the `type` is `"mining-with-fluid"`.
 */
MiningWithFluidModifier | /**
 * Loaded when the `type` is `"rail-support-on-deep-oil-ocean"`.
 */
RailSupportOnDeepOilOceanModifier | /**
 * Loaded when the `type` is `"rail-planner-allow-elevated-rails"`.
 */
RailPlannerAllowElevatedRailsModifier | /**
 * Loaded when the `type` is `"beacon-distribution"`.
 */
BeaconDistributionModifier | /**
 * Loaded when the `type` is `"create-ghost-on-entity-death"`.
 */
CreateGhostOnEntityDeathModifier | /**
 * Loaded when the `type` is `"belt-stack-size-bonus"`.
 */
BeltStackSizeBonusModifier | /**
 * Loaded when the `type` is `"unlock-logistic-network"`.
 */
UnlockLogisticNetworkModifier;
/**
 * A dictionary of mod names to mod versions of all active mods. It can be used to adjust mod functionality based on the presence of other mods.
 * @example ```
-- executes pineapple only when the pizza mod is active
if mods["pizza"] then
  pineapple()
end
```
 * @example ```
-- when the only active mod is the space-age mod with version 2.0.7
-- then this logs
for name, version in pairs(mods) do
  log(name .. " version " .. version) -- => space-age version 2.0.7
end
```
 * @example ```
-- uses a features only available past a certain base mod version
if helpers.compare_versions(mods["base"], "2.0.56") >= 0 then
  use_new_features()
end
```
 */
type Mods = Record<string, string>;
/**
 * The name of a {@link ModuleCategory | prototype:ModuleCategory}.
 * @example ```
"productivity"
```
 * @example ```
"efficiency"
```
 */
type ModuleCategoryID = string;
type ModuleTint = 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'none';
interface ModuleTransferTipTrigger extends CountBasedTipTrigger {
    module: ItemID;
    type: 'module-transfer';
}
/**
 * The name of a {@link MouseCursor | prototype:MouseCursor}.
 * @example ```
"selection-tool-cursor"
```
 */
type MouseCursorID = string;
/**
 * Defines how this entity connects to its neighbours
 */
interface NeighbourConnectable {
    /**
     * If the connection positions and directions will be affected by entity's direction.
     */
    affected_by_direction?: boolean;
    /**
     * Definitions of the connection points.
     */
    connections: NeighbourConnectableConnectionDefinition[];
    /**
     * Distance by which connection point is shifted along its direction to select a position where neighbor will be searched.
     */
    neighbour_search_distance?: float;
}
type NeighbourConnectableConnectionCategory = string;
/**
 * In order for 2 NeighbourConnectable to connect they need to share a connection point at the same position with opposite direction and both accept neighbor's category.
 */
interface NeighbourConnectableConnectionDefinition {
    /**
     * Name of a category this connection should belong to. Used when deciding which connections are allowed to connect to this.
     *
     * Cannot be an empty string.
     */
    category: NeighbourConnectableConnectionCategory;
    location: MapLocation;
    /**
     * Table of neighbor categories this connection will connect to.
     */
    neighbour_category?: NeighbourConnectableConnectionCategory[];
}
interface NestedTriggerEffectItem extends TriggerEffectItem {
    action: Trigger;
    type: 'nested-result';
}
/**
 * A boolean or double as simple values or a string that represents a math expression. The expression parser recognizes five basic token types (with their regex):
 *
 * - **Whitespace:** `[ \n\r\t]*`
 *
 * - **Identifier:** `[a-zA-Z_][a-zA-Z0-9_:]*` (e.g. cat_bar123)
 *
 * - **Number:** `(0x[0-9a-f]+|([0-9]+\.?[0-9]*|\.[0-9]+)(e-?[0-9]+)?)` (e.g. `3.2`, `100`, `.6`, `4.2e-5`, `0x2a5f`). Supports hexadecimal input and scientific notation for decimal numbers.
 *
 * - **String:** `("[^"]*"|'[^']*')` (e.g. `"cat bar 123"`, `'control-setting:copper-ore'`)
 *
 * - **Operator:** See the list below
 *
 * Identifiers are used to name functions and variables. The built-in functions and variables are documented in the {@link auxiliary docs | auxiliary:noise-expressions}. Mods can define their own noise expressions which can be used as variables and functions. The entry points for this are {@link NamedNoiseFunction | prototype:NamedNoiseFunction} and {@link NamedNoiseExpression | prototype:NamedNoiseExpression} as well as local functions and expressions.
 *
 * All functions accept both named and positional arguments. To differentiate between these function calls, positional arguments start/end with `(`/`)` and named arguments with `{`/`}`, e.g. `clamp(x, -1, 1)` and `clamp{min = -1, max = 1, value = x}` are the same function call. Because of this, positional arguments can't be mixed with named arguments. A function can't have more than 255 parameters.
 *
 * Recursion is not supported.
 *
 * The following operators are available, ordered by precedence:
 *
 * - `x^y`: Exponentiation (fast, inaccurate), equivalent to the built-in `pow(x, y)` noise function
 *
 * - `+x`, `-x`, `~x`: Unary plus and minus and unary bitwise not
 *
 * - `x*y`, `x/y`, `x%y`, `x%%y`: Multiplication and division, modulo and remainder
 *
 * - `x+y`, `x-y`: Addition and subtraction
 *
 * - `x<y`, `x<=y`, `x>y`, `x>=y`: Less than, less than or equal, greater than, greater than or equal
 *
 * - `x==y`, `x~=y`, `x!=y`: Equal to and not equal to (Lua and C++ syntax)
 *
 * - `x&y`: Bitwise and
 *
 * - `x~y`: Bitwise xor
 *
 * - `x|y`: Bitwise or
 *
 * Modulo is implemented as `x - floor(x / y) * y` and remainder uses C++ {@link `fmod(x, y)` | https://en.cppreference.com/w/cpp/numeric/math/fmod} function.
 *
 * The boolean operators (less than, less than or equal, equal, not equal, greater than, greater than or equal) take two numbers and return 0 for false or 1 for true.
 *
 * The bitwise operators convert single-precision floating-point numbers to signed 32-bit integers before computing the result.
 *
 * Exponentiation and the unary operators are right-to-left associative. The rest of the operators are left-to-right associative.
 * @example ```
"distance_from_nearest_point{x = x, y = y, points = starting_positions}"
```
 * @example ```
"clamp(x, -1, 1)"
```
 */
type NoiseExpression = string | boolean | double;
/**
 * The advantage of noise functions over {@link noise expressions | prototype:NoiseExpression} is that they have parameters.
 */
interface NoiseFunction {
    expression: NoiseExpression;
    /**
     * A map of expression name to expression.
     *
     * Local expressions are meant to store data locally similar to local variables in Lua. Their purpose is to hold noise expressions used multiple times in the named noise expression, or just to tell the reader that the local expression has a specific purpose. Local expressions can access other local definitions and also function parameters, but recursive definitions aren't supported.
     */
    local_expressions?: Record<string, NoiseExpression>;
    /**
     * A map of function name to function.
     *
     * Local functions serve the same purpose as local expressions - they aren't visible outside of the specific prototype and they have access to other local definitions.
     */
    local_functions?: Record<string, NoiseFunction>;
    /**
     * The order of the parameters matters because functions can also be called with positional arguments.
     *
     * A function can't have more than 255 parameters.
     */
    parameters: string[];
}
/**
 * Modifier that does nothing. Can be used to show custom scripted effects in the technology GUI.
 */
interface NothingModifier extends BaseModifier {
    effect_description?: LocalisedString;
    type: 'nothing';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface OffshorePumpGraphicsSet {
    /**
     * Rendered in "object" layer, with secondary draw order 0.
     */
    animation?: Animation4Way;
    /**
     * Rendered in layer specified by `base_render_layer`, with secondary draw order 0.
     */
    base_pictures?: Sprite4Way;
    base_render_layer?: RenderLayer;
    /**
     * Rendered in "object" layer, with secondary draw order 20.
     */
    fluid_animation?: Animation4Way;
    /**
     * Rendered in "object" layer, with secondary draw order 40.
     */
    glass_pictures?: Sprite4Way;
    underwater_layer_offset?: int8;
    /**
     * Drawn by tile renderer when water animation is enabled.
     */
    underwater_pictures?: Sprite4Way;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface OrTipTrigger {
    /**
     * If at least one of the triggers is fulfilled, this trigger is considered fulfilled.
     */
    triggers: TipTrigger[];
    type: 'or';
}
/**
 * The order property is a simple `string`. When the game needs to sort prototypes (of the same type), it looks at their order properties and sorts those alphabetically. A prototype with an order string of `"a"` will be listed before other prototypes with order string `"b"` or `"c"`. The `"-"` or `"[]"` structures that can be found in vanilla order strings do *not* have any special meaning.
 *
 * The alphabetical sorting uses {@link lexicographical comparison | https://en.wikipedia.org/wiki/Lexicographic_order} to determine if a given prototype is shown before or after another. If the order strings are equal then the game falls back to comparing the prototype names to determine order.
 *
 * The order of special characters can be identified by looking at a UTF-8 character list. This is the order some common characters are sorted in:
 *
 * - "-"
 *
 * - "0"
 *
 * - "9"
 *
 * - "A"
 *
 * - "Z"
 *
 * - "["
 *
 * - "]"
 *
 * - "a"
 *
 * - "z"
 *
 * The following order strings would be ordered thusly then:
 *
 * - "-"
 *
 * - "a"
 *
 * - "ab"
 *
 * - "azaaa" (`b` is sorted before `z`, so "ab" comes before "az", regardless of the letters following it)
 *
 * - "b"
 *
 * - "b-zzz"
 *
 * - "b[aaa]" (`[` is sorted after `-` in UTF-8)
 *
 * - "bb" (`b` is sorted after `[` in UTF-8)
 * @example ```
{  -- This item will be shown after the below one
  type = "item",
  name = "item-1",
  order = "ad",
},
{  -- This item will be shown before the above one
  type = "item",
  name = "item-2",
  order = "ab",
}
```
 */
type Order = string;
interface OrientedCliffPrototype {
    collision_bounding_box: BoundingBox;
    pictures?: SpriteVariations;
    pictures_lower?: SpriteVariations;
    render_layer?: RenderLayer;
}
interface OrientedCliffPrototypeSet {
    east_to_none: OrientedCliffPrototype;
    east_to_north: OrientedCliffPrototype;
    east_to_south: OrientedCliffPrototype;
    east_to_west: OrientedCliffPrototype;
    none_to_east: OrientedCliffPrototype;
    none_to_north: OrientedCliffPrototype;
    none_to_south: OrientedCliffPrototype;
    none_to_west: OrientedCliffPrototype;
    north_to_east: OrientedCliffPrototype;
    north_to_none: OrientedCliffPrototype;
    north_to_south: OrientedCliffPrototype;
    north_to_west: OrientedCliffPrototype;
    south_to_east: OrientedCliffPrototype;
    south_to_none: OrientedCliffPrototype;
    south_to_north: OrientedCliffPrototype;
    south_to_west: OrientedCliffPrototype;
    west_to_east: OrientedCliffPrototype;
    west_to_none: OrientedCliffPrototype;
    west_to_north: OrientedCliffPrototype;
    west_to_south: OrientedCliffPrototype;
}
interface OtherColors {
    bar?: ElementImageSet;
    color?: Color;
    less_than: double;
}
/**
 * The name of a {@link ParticlePrototype | prototype:ParticlePrototype}.
 * @example ```
"beacon-metal-particle-small"
```
 * @example ```
"wooden-particle"
```
 */
type ParticleID = string;
interface PasteEntitySettingsTipTrigger extends CountBasedTipTrigger {
    match_type_only?: boolean;
    source?: EntityID;
    target?: EntityID;
    type: 'paste-entity-settings';
}
interface PathFinderSettings {
    /**
     * When looking for path from cache make sure it doesn't end too far from requested end. This is typically higher than accept value for the start because the end target can be moving.
     */
    cache_accept_path_end_distance_ratio: double;
    /**
     * When looking for path from cache make sure it doesn't start too far from requested start in relative distance terms.
     */
    cache_accept_path_start_distance_ratio: double;
    /**
     * When searching for connection to path cache path, search at most for this number of steps times the initial estimate.
     */
    cache_max_connect_to_cache_steps_multiplier: uint32;
    /**
     * When assigning rating to the best path this * end distances is considered. This is typically higher than value for the start to achieve better path end quality.
     */
    cache_path_end_distance_rating_multiplier: double;
    /**
     * When assigning rating to the best path this * start distances is considered.
     */
    cache_path_start_distance_rating_multiplier: double;
    /**
     * This is the "threshold" to decide what is short and what is not.
     */
    direct_distance_to_consider_short_request: uint32;
    /**
     * Enemy is not moving/or is too close and has different destination.
     */
    enemy_with_different_destination_collision_penalty: double;
    /**
     * Collision penalty for collisions in the extended bounding box but outside the entity's actual bounding box.
     */
    extended_collision_penalty: double;
    /**
     * The pathfinder performs a step of the backward search every `fwd2bwd_ratio`'th step. The minimum allowed value is 2, which means symmetric search.
     */
    fwd2bwd_ratio: uint32;
    /**
     * Simplification for now; collision with everything else is this.
     */
    general_entity_collision_penalty: double;
    /**
     * Collision penalty for successors of positions that require destroy to reach.
     */
    general_entity_subsequent_collision_penalty: double;
    /**
     * When comparing nodes in open which one to check next, heuristic value is multiplied by this ratio. The higher the number the more is the search directed directly towards the goal.
     */
    goal_pressure_ratio: double;
    /**
     * If there is a moving unit further than this we don't really care.
     */
    ignore_moving_enemy_collision_distance: double;
    /**
     * Minimal distance to goal for path to be searched in long path cache.
     */
    long_cache_min_cacheable_distance: double;
    long_cache_size: uint32;
    /**
     * Up until this amount any client will be served by the path finder (no estimate on the path length).
     */
    max_clients_to_accept_any_new_request: uint32;
    /**
     * From max_clients_to_accept_any_new_request till this one only those that have a short estimate will be served.
     */
    max_clients_to_accept_short_new_request: uint32;
    /**
     * When this is exhausted no more requests are allowed, at the moment the first path to exhaust this will be finished (even if it is hundreds of steps).
     */
    max_steps_worked_per_tick: double;
    max_work_done_per_tick: uint32;
    /**
     * Absolute minimum of steps that will be performed for every path find request no matter what.
     */
    min_steps_to_check_path_find_termination: uint32;
    /**
     * Same as cache_accept_path_end_distance_ratio, but used for negative cache queries.
     */
    negative_cache_accept_path_end_distance_ratio: double;
    /**
     * Same as cache_accept_path_start_distance_ratio, but used for negative cache queries.
     */
    negative_cache_accept_path_start_distance_ratio: double;
    negative_path_cache_delay_interval: uint32;
    overload_levels: uint32[];
    overload_multipliers: double[];
    /**
     * Minimal number of algorithm steps for path to be inserted into the short path cache.
     */
    short_cache_min_algo_steps_to_cache: uint32;
    /**
     * Minimal distance to goal for path to be searched in short path cache.
     */
    short_cache_min_cacheable_distance: double;
    /**
     * Number of elements in the cache.
     */
    short_cache_size: uint32;
    /**
     * If a short request takes more than this many steps, it will be rescheduled as a long request.
     */
    short_request_max_steps: uint32;
    /**
     * How many steps will be allocated to short requests each tick, as a ratio of all available steps per tick.
     */
    short_request_ratio: double;
    /**
     * Somewhere along the path is stuck enemy we need to avoid. This is mainly to handle situations when units have arrived and are attacking the target then units further in the back will use this and run around the target.
     */
    stale_enemy_with_same_destination_collision_penalty: double;
    /**
     * If the current actual cost from start is higher than this times estimate of start to goal then path finding is terminated.
     */
    start_to_goal_cost_multiplier_to_terminate_path_find: double;
    use_path_cache: boolean;
}
/**
 * Not all prototypes that use this type are affected by all properties.
 */
interface PerceivedPerformance {
    /**
     * Affects animation speed.
     */
    maximum?: double;
    /**
     * Affects animation speed.
     *
     * Must be less than or equal to `maximum`.
     */
    minimum?: double;
    /**
     * Affects {@link MainSound | prototype:MainSound} if {@link MainSound::match_progress_to_activity | prototype:MainSound::match_progress_to_activity}, {@link MainSound::match_volume_to_activity | prototype:MainSound::match_volume_to_activity} or {@link MainSound::match_speed_to_activity | prototype:MainSound::match_speed_to_activity} is `true`.
     */
    performance_to_activity_rate?: double;
}
type PersistentWorldAmbientSoundDefinition = {
    sound: Sound;
} | Sound;
interface PersistentWorldAmbientSoundsDefinition {
    /**
     * Mandatory if `crossfade` is defined.
     */
    base_ambience?: PersistentWorldAmbientSoundDefinition | PersistentWorldAmbientSoundDefinition[];
    crossfade?: PersistentWorldAmbientSoundsDefinitionCrossfade;
    semi_persistent?: SemiPersistentWorldAmbientSoundDefinition | SemiPersistentWorldAmbientSoundDefinition[];
    /**
     * Mandatory if `crossfade` is defined.
     */
    wind?: PersistentWorldAmbientSoundDefinition | PersistentWorldAmbientSoundDefinition[];
}
type PersistentWorldAmbientSoundsDefinitionCrossfade = Fade & {
    order: [
        'wind' | 'base_ambience',
        'wind' | 'base_ambience'
    ];
};
interface PipeConnectionDefinition {
    /**
     * Direction this connection should be facing when entity direction is north-east. When entity is rotated, effective direction will be computed based on this value.
     *
     * Only loaded if `connection_type` is `"normal"` or `"underground"`.
     */
    alt_direction?: defines.direction;
    /**
     * Relative position of the pipe connection when entity direction is north-east.
     *
     * Only loaded if `connection_type` is `"normal"` or `"underground"`.
     */
    alt_position?: MapPosition;
    /**
     * Fluidboxes' pipe connections are only allowed to connect with each other if they share a connection category. For example a mod could have a "steam pipes" and "cryogenic pipes" category that should not connect with each other.
     *
     * In case of a normal connection, a pipe connection can be in multiple connection categories. This allows to create a mod where pipes of different categories would not connect to each other while still making it possible for crafting machines and other entities to connect to any of the specified pipes.
     *
     * By default, all pipe connections have the `"default"` category. So a pipe that should connect to a new category and standard pipes can have the `connection_category = {"my-new-pipe", "default"}`.
     *
     * May have at most one category when `connection_type` is `"underground"`.
     *
     * Only loaded if `connection_type` is `"normal"` or `"underground"`.
     */
    connection_category?: string | string[];
    /**
     * Selects set of rules to follow when looking for other FluidBox this connection should connect to.
     */
    connection_type?: PipeConnectionType;
    /**
     * Primary direction this connection points to when entity direction is north and the entity is not mirrored. When entity is rotated or mirrored, effective direction will be computed based on this value.
     *
     * Only loaded, and mandatory if `connection_type` is `"normal"` or `"underground"`.
     */
    direction?: defines.direction;
    /**
     * Array of the {@link WorkingVisualisation::name | prototype:WorkingVisualisation::name} of working visualisations to enable when this pipe connection is present.
     *
     * If the owning fluidbox has {@link draw_only_when_connected | prototype:FluidBox::draw_only_when_connected} set to `true`, then the working visualisation is only enabled if this pipe connection is *connected*.
     */
    enable_working_visualisations?: string[];
    /**
     * Allowed direction of fluid flow at this connection. Pipeline entities (`pipe`, `pipe-to-ground`, and `storage-tank`) do not support this property.
     */
    flow_direction?: FluidFlowDirection;
    /**
     * If true, connection arrows and fluid icons will not be drawn for this connection when the entity is selected or in alt-mode.
     */
    hide_connection_info?: boolean;
    /**
     * Expected to be unique inside of a single entity. Used to uniquely identify where a linked connection should connect to.
     *
     * Only loaded, and mandatory if `connection_type` is `"linked"`.
     */
    linked_connection_id?: FluidBoxLinkedConnectionID;
    /**
     * Only loaded if `connection_type` is `"underground"`.
     */
    max_distance_tint?: Color;
    /**
     * Only loaded if `connection_type` is `"underground"`.
     */
    max_underground_distance?: uint8;
    /**
     * Position relative to entity's center where pipes can connect to this fluidbox regardless the directions of entity.
     *
     * Only loaded if `connection_type` is `"normal"` or `"underground"`.
     */
    position?: MapPosition;
    /**
     * The 4 separate positions corresponding to the 4 main directions of entity. Positions must correspond to directions going one after another.
     *
     * This is used for example by "pumpjack" where connections are consistently near bottom-left corner (2 directions) or near top-right corner (2 directions).
     *
     * Only loaded, and mandatory if `position` is not defined and if `connection_type` is `"normal"` or `"underground"`.
     */
    positions?: [
        MapPosition,
        MapPosition,
        MapPosition,
        MapPosition
    ];
    /**
     * An underground connection may be defined as colliding with tiles in which case if any colliding tile is placed between underground ends the connection will not be established.
     *
     * In order to connect, both ends must have the same collision mask specified.
     *
     * Only loaded if `connection_type` is `"underground"`.
     */
    underground_collision_mask?: CollisionMaskConnector;
}
type PipeConnectionType = /**
 * 2 connections are required to be adjacent tiles next to each other on their respective directions.
 */
'normal' | /**
 * Allows distant connection up to a certain limit. Those connections may be blocked by tiles.
 */
'underground' | /**
 * For mods, connections between entities have to be explicitly requested by script.
 */
'linked';
interface PipePictures {
    corner_down_left?: SpriteVariations;
    corner_down_left_disabled_visualization?: Sprite;
    corner_down_left_frozen?: SpriteVariations;
    corner_down_left_visualization?: Sprite;
    corner_down_right?: SpriteVariations;
    corner_down_right_disabled_visualization?: Sprite;
    corner_down_right_frozen?: SpriteVariations;
    corner_down_right_visualization?: Sprite;
    corner_up_left?: SpriteVariations;
    corner_up_left_disabled_visualization?: Sprite;
    corner_up_left_frozen?: SpriteVariations;
    corner_up_left_visualization?: Sprite;
    corner_up_right?: SpriteVariations;
    corner_up_right_disabled_visualization?: Sprite;
    corner_up_right_frozen?: SpriteVariations;
    corner_up_right_visualization?: Sprite;
    cross?: SpriteVariations;
    cross_disabled_visualization?: Sprite;
    cross_frozen?: SpriteVariations;
    cross_visualization?: Sprite;
    ending_down?: SpriteVariations;
    ending_down_disabled_visualization?: Sprite;
    ending_down_frozen?: SpriteVariations;
    ending_down_visualization?: Sprite;
    ending_left?: SpriteVariations;
    ending_left_disabled_visualization?: Sprite;
    ending_left_frozen?: SpriteVariations;
    ending_left_visualization?: Sprite;
    ending_right?: SpriteVariations;
    ending_right_disabled_visualization?: Sprite;
    ending_right_frozen?: SpriteVariations;
    ending_right_visualization?: Sprite;
    ending_up?: SpriteVariations;
    ending_up_disabled_visualization?: Sprite;
    ending_up_frozen?: SpriteVariations;
    ending_up_visualization?: Sprite;
    fluid_background?: Sprite;
    /**
     * Visualizes the flow of the fluid in the pipe. Drawn when the fluid's temperature is above {@link FluidPrototype::gas_temperature | prototype:FluidPrototype::gas_temperature}.
     */
    gas_flow?: Animation;
    /**
     * Visualizes the flow of the fluid in the pipe. Drawn when `(fluid_temp - fluid_min_temp) / (fluid_max_temp - fluid_min_temp)` is larger than `2/3` and the fluid's temperature is below {@link FluidPrototype::gas_temperature | prototype:FluidPrototype::gas_temperature}.
     */
    high_temperature_flow?: Sprite;
    horizontal_window_background?: Sprite;
    /**
     * Visualizes the flow of the fluid in the pipe. Drawn when `(fluid_temp - fluid_min_temp) / (fluid_max_temp - fluid_min_temp)` is less than or equal to `1/3` and the fluid's temperature is below {@link FluidPrototype::gas_temperature | prototype:FluidPrototype::gas_temperature}.
     */
    low_temperature_flow?: Sprite;
    /**
     * Visualizes the flow of the fluid in the pipe. Drawn when `(fluid_temp - fluid_min_temp) / (fluid_max_temp - fluid_min_temp)` is larger than `1/3` and less than or equal to `2/3` and the fluid's temperature is below {@link FluidPrototype::gas_temperature | prototype:FluidPrototype::gas_temperature}.
     */
    middle_temperature_flow?: Sprite;
    straight_horizontal?: SpriteVariations;
    straight_horizontal_disabled_visualization?: Sprite;
    straight_horizontal_frozen?: SpriteVariations;
    straight_horizontal_visualization?: Sprite;
    straight_horizontal_window?: SpriteVariations;
    straight_horizontal_window_disabled_visualization?: Sprite;
    straight_horizontal_window_frozen?: SpriteVariations;
    straight_horizontal_window_visualization?: Sprite;
    straight_vertical?: SpriteVariations;
    straight_vertical_disabled_visualization?: Sprite;
    straight_vertical_frozen?: SpriteVariations;
    straight_vertical_single?: SpriteVariations;
    straight_vertical_single_disabled_visualization?: Sprite;
    straight_vertical_single_frozen?: SpriteVariations;
    straight_vertical_single_visualization?: Sprite;
    straight_vertical_visualization?: Sprite;
    straight_vertical_window?: SpriteVariations;
    straight_vertical_window_disabled_visualization?: Sprite;
    straight_vertical_window_frozen?: SpriteVariations;
    straight_vertical_window_visualization?: Sprite;
    t_down?: SpriteVariations;
    t_down_disabled_visualization?: Sprite;
    t_down_frozen?: SpriteVariations;
    t_down_visualization?: Sprite;
    t_left?: SpriteVariations;
    t_left_disabled_visualization?: Sprite;
    t_left_frozen?: SpriteVariations;
    t_left_visualization?: Sprite;
    t_right?: SpriteVariations;
    t_right_disabled_visualization?: Sprite;
    t_right_frozen?: SpriteVariations;
    t_right_visualization?: Sprite;
    t_up?: SpriteVariations;
    t_up_disabled_visualization?: Sprite;
    t_up_frozen?: SpriteVariations;
    t_up_visualization?: Sprite;
    vertical_window_background?: Sprite;
}
interface PlaceAsTile {
    condition: CollisionMaskConnector;
    condition_size: uint32;
    invert?: boolean;
    result: TileID;
    tile_condition?: TileID[];
}
interface PlaceEquipmentTipTrigger extends CountBasedTipTrigger {
    equipment?: EquipmentID;
    type: 'place-equipment';
}
interface PlanTrainPathTipTrigger {
    distance: double;
    type: 'plan-train-path';
}
interface PlanetPrototypeMapGenSettings {
    autoplace_controls?: Record<AutoplaceControlID, FrequencySizeRichness>;
    /**
     * Each setting in this table maps the string type to the settings for that type.
     */
    autoplace_settings?: Record<'entity' | 'tile' | 'decorative', AutoplaceSettings>;
    /**
     * Used for showing the planet icon in map generator GUI next to aux climate control.
     */
    aux_climate_control?: boolean;
    cliff_settings?: CliffPlacementSettings;
    /**
     * Used for showing the planet icon in map generator GUI next to moisture climate control.
     */
    moisture_climate_control?: boolean;
    /**
     * Map of property name (e.g. "elevation") to name of noise expression that will provide it. Entries may be omitted. A notable usage is changing autoplace behavior of an entity based on the preset, which cannot be read from a noise expression.
     */
    property_expression_names?: Record<string, string | boolean | double>;
    /**
     * Map of property name (`"elevation"`, etc) to a runtime-parsed noise expression, e.g. `"elevation_lakes - 10"`. Entries may be omitted. A property present in `property_expressions` takes precedence over `property_expression_names`.
     */
    property_expressions?: Record<string, NoiseExpression>;
    territory_settings?: TerritorySettings;
}
interface PlatformBackdrop {
    /**
     * Color of atmospheric light. Multiplied by 10 in shader.
     */
    atmosphere_color?: Color;
    /**
     * Color of dawn side of terminator light. Multiplied by 10 in shader.
     */
    atmosphere_ray_light_color_1?: Color;
    /**
     * Color of dusk side of terminator light. Multiplied by 10 in shader.
     */
    atmosphere_ray_light_color_2?: Color;
    /**
     * Width of the atmosphere layer as portion of the total radius.
     */
    atmosphere_thickness?: float;
    /**
     * Intensity of the flow map effect. Begins to degenerate at high values.
     */
    cloud_flow_intensity?: float;
    /**
     * How many seconds it takes the flow effect to loop.
     */
    cloud_flow_seconds?: float;
    cloud_normal_intensity?: float;
    /**
     * Rotational speed of the clouds laterally across the planet relative to `rotation_seconds` of the planet. `-1.0` means it counteracts the rotation rate and makes clouds remain in place. `0.0` means it drifts along with planet surface.
     */
    cloud_panning_rate?: float;
    /**
     * How far below the atmosphere layer should the clouds be.
     */
    cloud_vertical_offset?: float;
    /**
     * Amount of cloud texture to be used based off of the alpha channel of the cloud texture.
     */
    cloudiness?: float;
    emission_scalar?: float;
    /**
     * When true only the dark side will receive emission.
     */
    emission_scales_with_shadow?: boolean;
    /**
     * Scales the speed at which the planet appears in view when flown towards.
     */
    flight_approach_speed?: float;
    /**
     * Cloud mapped over the planet as the surface texture.
     */
    global_cloud?: EffectTexture;
    /**
     * Flow map distorting the global cloud.
     */
    global_cloud_flow?: EffectTexture;
    global_cloud_normal?: EffectTexture;
    /**
     * Sprite or Animation to be referenced by `hero_clouds` definitions with `sprite_index` 1.
     */
    hero_cloud_texture_1?: Animation;
    /**
     * Sprite or Animation to be referenced by `hero_clouds` definitions with `sprite_index` 2.
     */
    hero_cloud_texture_2?: Animation;
    /**
     * Sprite or Animation to be referenced by `hero_clouds` definitions with `sprite_index` 3.
     */
    hero_cloud_texture_3?: Animation;
    /**
     * Individual Hero Cloud decals over the planet surface. The maximum number is four.
     */
    hero_clouds?: PlatformBackdropHeroCloud[];
    /**
     * When true the hero clouds will add their color to emission as well.
     */
    hero_clouds_are_emissive?: boolean;
    /**
     * Color of light.
     */
    light_color?: Color;
    light_direction?: Vector3D;
    /**
     * Harshness of the terminator. Functions like atmosphere thickness.
     */
    light_intensity_contrast?: float;
    /**
     * Perceived size of the light. Also affects size of the specular spot.
     */
    light_radius?: float;
    /**
     * How strongly the planet moves with camera. `{1.0, 1.0}` means it tracks the starfield. `{0.0, 0.0}` means it tracks the foreground tiles.
     */
    parallax_strength?: Vector;
    /**
     * Tilt and pitch of the planet axis.
     */
    planet_axis?: Vector;
    /**
     * How much tilt and pitch vary over time.
     */
    planet_axis_deviation_amplitude?: Vector;
    /**
     * Number of seconds it takes for tilt and pitch to complete one cycle of deviation.
     */
    planet_axis_deviation_seconds?: Vector;
    /**
     * Emissive light added to the surface. Can be disabled on lit side using the `emission_scales_with_shadow` property.
     */
    planet_emission?: EffectTexture;
    /**
     * Normal map of the surface deforming local sphere normal.
     */
    planet_normal?: EffectTexture;
    /**
     * Glossiness of the surface in red channel.
     */
    planet_reflectivity?: EffectTexture;
    /**
     * Wrapped around the surface of the sphere using equirectangular projection.
     */
    planet_surface?: EffectTexture;
    position?: Vector;
    radius?: float;
    /**
     * How many seconds it takes for the planet to do one revolution.
     */
    rotation_seconds?: float;
    /**
     * Color of specular light.
     */
    specular_color?: Color;
    specular_intensity?: float;
    surface_normal_intensity?: float;
    /**
     * How far below the atmosphere layer should the surface be.
     */
    surface_vertical_offset?: float;
}
interface PlatformBackdropHeroCloud {
    /**
     * Random position offset of the cloud animation. Refreshed every loop.
     */
    position_deviation?: Vector;
    /**
     * With each planet revolution, the cloud smoothly travels along this path by approximating the provided points. If only single position is provided, it remains stationary at that point.
     */
    positions?: Vector[];
    projection_style?: 'none' | 'front-only' | 'front-and-back' | 'front-and-back-inverted';
    rotate_with_planet?: boolean;
    rotation_deviation?: float;
    rotation_speed?: float;
    /**
     * Cloud size as a proportion of the total planet size, meaning `1` spans whole planet.
     */
    size?: Vector;
    /**
     * 1, 2, 3 use cloud sprites 1, 2, 3 respectively. 0 will disable this cloud. Anything else is invalid.
     */
    sprite_index?: uint8;
    /**
     * Random frame offset of the cloud animation if the graphic is an animation.
     */
    starting_frame_offset?: uint16;
}
/**
 * Defines when controller vibrations should be played.
 */
type PlayFor = /**
 * Play the vibration only if it was caused by the player. For example when shooting a gun, vibration will play when the character shoots but not when a turret shoots.
 */
'character_actions' | /**
 * Always play the vibration. Useful for example for explosions.
 */
'everything';
interface PlaySoundTriggerEffectItem extends TriggerEffectItem {
    /**
     * Negative values are silently clamped to 0.
     */
    max_distance?: float;
    /**
     * Negative values are silently clamped to 0.
     */
    min_distance?: float;
    play_on_target_position?: boolean;
    sound: Sound;
    type: 'play-sound';
}
interface PlayerColorData {
    chat_color: Color;
    name: string;
    player_color: Color;
}
type PlayerInputMethodFilter = 'all' | 'keyboard_and_mouse' | 'game_controller';
interface PlumeEffect extends StatelessVisualisation {
    age_discrimination?: int8;
}
interface PlumesSpecification {
    max_probability?: float;
    max_y_offset?: float;
    min_probability?: float;
    min_y_offset?: float;
    /**
     * If given, the plumes will only render if this area is on screen (relative to the thruster)
     */
    render_box?: BoundingBox;
    /**
     * Array may not be empty and may at most have 255 elements.
     *
     * Non-zero `period` needs to be provided. May not have `positions` or `particle_tick_offset`.
     */
    stateless_visualisations?: PlumeEffect | PlumeEffect[];
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface PodAnimationProcessionBezierControlPoint {
    /**
     * the frame of the pod animation played.
     */
    frame: float;
    timestamp: MapTick;
}
interface PodAnimationProcessionLayer {
    frames: PodAnimationProcessionBezierControlPoint[];
    graphic?: ProcessionGraphic;
    type: 'pod-animation';
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface PodDistanceTraveledProcessionBezierControlPoint {
    /**
     * `distance` and `distance_t` interpolate a double smoothly over time.
     */
    distance?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    distance_t?: double;
    /**
     * Mandatory if `distance` is defined.
     */
    timestamp?: MapTick;
}
interface PodDistanceTraveledProcessionLayer {
    contribute_to_distance_traveled?: boolean;
    distance_traveled_contribution?: float;
    frames: PodDistanceTraveledProcessionBezierControlPoint[];
    /**
     * The group this layer belongs to, for inheritance.
     */
    reference_group?: ProcessionLayerInheritanceGroupID;
    type: 'pod-distance-traveled';
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface PodMovementProcessionBezierControlPoint {
    /**
     * `offset` and `offset_t` interpolate a vector smoothly over time using `offset_rate` and `offset_rate_t` for a 0-1 rate curve.
     *
     * Vector value.
     */
    offset?: Vector;
    /**
     * Rate 0-1 value.
     */
    offset_rate?: double;
    /**
     * Rate tangent.
     */
    offset_rate_t?: double;
    /**
     * Vector tangent.
     */
    offset_t?: Vector;
    /**
     * `tilt` and `tilt_t` interpolate a double smoothly over time.
     */
    tilt?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    tilt_t?: double;
    /**
     * Mandatory if `tilt` is defined.
     */
    timestamp?: MapTick;
}
/**
 * @example ```
{
  type = "pod-movement",
  frames =
  {
    { timestamp = 700 , tilt = 0.0               , tilt_t = 0 },
    { timestamp = 700 , offset = {0, 0 - 500}    , offset_t = {0, -40} },
    { timestamp = 900 , offset = {15, -60 - 500} , offset_t = {-10, -10} },
    { timestamp = 900 , opacity = 1.0 },
    { timestamp = 960 , tilt = 0.05              , tilt_t = -0.03 },
    { timestamp = 1050, tilt = 0.25              , tilt_t = 0 },
    { timestamp = 1050, offset = {40, -70 - 500} , offset_t = {-1, 0} },
    { timestamp = 1050, opacity = 0.0 },
    { timestamp = 700 , offset_rate = 0 },
    { timestamp = 1050, offset_rate = 1.0 }
  }
}
```
 */
interface PodMovementProcessionLayer {
    contribute_to_distance_traveled?: boolean;
    distance_traveled_contribution?: float;
    frames: PodMovementProcessionBezierControlPoint[];
    /**
     * Adds the final position value from given layer to this one.
     */
    inherit_from?: ProcessionLayerInheritanceGroupID;
    /**
     * The group this layer belongs to, for inheritance.
     */
    reference_group?: ProcessionLayerInheritanceGroupID;
    type: 'pod-movement';
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface PodOpacityProcessionBezierControlPoint {
    /**
     * `cutscene_opacity` and `cutscene_opacity_t` interpolate a double smoothly over time.
     */
    cutscene_opacity?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    cutscene_opacity_t?: double;
    /**
     * `lut_blend` and `lut_blend_t` interpolate a double smoothly over time.
     *
     * LUT won't be overridden however, until the pod is drawn above the game via `draw_switch_tick`.
     */
    lut_blend?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    lut_blend_t?: double;
    /**
     * `outside_opacity` and `outside_opacity_t` interpolate a double smoothly over time.
     */
    outside_opacity?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    outside_opacity_t?: double;
    /**
     * Mandatory if `cutscene_opacity` or `outside_opacity` is defined.
     */
    timestamp?: MapTick;
}
interface PodOpacityProcessionLayer {
    /**
     * Default values if unspecified:
     *
     * - cutscene_opacity : 1.0
     *
     * - outside_opacity : 1.0
     *
     * - lut_blend : 0.0
     *
     * - environment_volume : 1.0
     *
     * - environment_muffle_intensity : 0.0
     */
    frames: PodOpacityProcessionBezierControlPoint[];
    lut: ColorLookupTable;
    type: 'pod-opacity';
}
/**
 * The pollution settings, the values are for 60 ticks (1 second).
 */
interface PollutionSettings {
    /**
     * Constant modifier a percentage of 1; the pollution eaten by a chunks tiles. Also known as absorption modifier.
     */
    ageing: double;
    /**
     * Amount that is diffused to neighboring chunks.
     */
    diffusion_ratio: double;
    enabled: boolean;
    enemy_attack_pollution_consumption_modifier: double;
    /**
     * Anything bigger than this is visualized as this value.
     */
    expected_max_per_chunk: double;
    min_pollution_to_damage_trees: double;
    /**
     * This much pollution units must be on the chunk to start diffusing.
     */
    min_to_diffuse: double;
    /**
     * Anything lower than this (but > 0) is visualized as this value.
     */
    min_to_show_per_chunk: double;
    pollution_per_tree_damage: double;
    pollution_restored_per_tree_damage: double;
    pollution_with_max_forest_damage: double;
}
/**
 * Probabilities of all items must add up to 100.
 */
type ProbabilityTable = ProbabilityTableItem[];
/**
 * The first number is the value.
 *
 * The second number is the probability in percents. It must be in the `(0, 100]` interval.
 */
type ProbabilityTableItem = [
    uint8,
    uint8
];
interface ProcessionAudio {
    /**
     * Mandatory if `type` is `"pod_catalogue"` or `type` is `"location_catalogue"`.
     */
    catalogue_id?: uint32;
    /**
     * Mandatory if `type` is `"looped-sound"`.
     */
    looped_sound?: InterruptibleSound;
    /**
     * Mandatory if `type` is `"sound"`.
     */
    sound?: Sound;
    type: ProcessionAudioType;
}
/**
 * Allows a prototype to load variable amount of sounds which may be referenced by index.
 */
type ProcessionAudioCatalogue = ProcessionAudioCatalogueItem[];
interface ProcessionAudioCatalogueItem {
    index: uint32;
    /**
     * One or the other.
     */
    looped_sound?: InterruptibleSound;
    /**
     * One or the other.
     */
    sound?: Sound;
}
/**
 * Controls sounds during procession.
 */
interface ProcessionAudioEvent {
    /**
     * Has to be defined unless the type is "stop-looped-sound".
     */
    audio?: ProcessionAudio;
    /**
     * Has to be defined unless the type is "play-sound".
     */
    loop_id?: uint32;
    type: ProcessionAudioEventType;
    /**
     * Has to be defined unless the type is "stop-looped-sound".
     */
    usage?: ProcessionAudioUsage;
}
/**
 * Type of {@link ProcessionAudioEvent | prototype:ProcessionAudioEvent}.
 */
type ProcessionAudioEventType = /**
 * Plays a single sound once.
 */
'play-sound' | /**
 * Starts a looping sound under a specified index until "stop-looped-sound" is triggered or the procession ends. Starting a second looped sound will stop the first.
 */
'start-looped-sound' | /**
 * Ends a looping sound under a specified index.
 */
'stop-looped-sound';
/**
 * Types of {@link ProcessionAudio | prototype:ProcessionAudio}.
 */
type ProcessionAudioType = /**
 * Empty graphic.
 */
'none' | /**
 * {@link Sound | prototype:Sound}.
 */
'sound' | /**
 * {@link Sound | prototype:Sound}.
 */
'looped-sound' | /**
 * Defined inside {@link CargoPodPrototype | prototype:CargoPodPrototype}.
 */
'pod-catalogue' | /**
 * Defined inside {@link SpaceLocationPrototype | prototype:SpaceLocationPrototype}.
 */
'location-catalogue';
/**
 * Who will hear {@link ProcessionAudioEvent | prototype:ProcessionAudioEvent}.
 */
type ProcessionAudioUsage = /**
 * The player inside a pod and an outside viewer.
 */
'both' | /**
 * Only the player inside a pod.
 */
'passenger' | /**
 * Only an outside viewer.
 */
'outside';
interface ProcessionGraphic {
    /**
     * Mandatory if `type` is `"animation"`.
     */
    animation?: Animation;
    /**
     * Mandatory if `type` is `"pod-catalogue"` or `type` is `"location-catalogue"`.
     */
    catalogue_id?: uint32;
    /**
     * Mandatory if `type` is `"sprite"`.
     */
    sprite?: Sprite;
    type: ProcessionGraphicType;
}
/**
 * Allows a prototype to load variable amount of sprites which may be referenced by index.
 */
type ProcessionGraphicCatalogue = ProcessionGraphicCatalogueItem[];
/**
 * Either animation or sprite must be provided.
 */
interface ProcessionGraphicCatalogueItem {
    animation?: Animation;
    index: uint32;
    sprite?: Sprite;
}
/**
 * Types of {@link ProcessionGraphic | prototype:ProcessionGraphic}.
 */
type ProcessionGraphicType = /**
 * Empty graphic.
 */
'none' | /**
 * {@link Sprite | prototype:Sprite}.
 */
'sprite' | /**
 * {@link Animation | prototype:Animation}.
 */
'animation' | /**
 * Defined inside {@link CargoPodPrototype | prototype:CargoPodPrototype}.
 */
'pod-catalogue' | /**
 * Defined inside {@link SpaceLocationPrototype | prototype:SpaceLocationPrototype}.
 */
'location-catalogue' | /**
 * Uses index from {@link CargoHatchDefinition | prototype:CargoHatchDefinition} to address catalogue inside {@link SpaceLocationPrototype | prototype:SpaceLocationPrototype}. Only works for graphics drawn in-world such as 'single-graphic'.
 */
'hatch-location-catalogue-index';
/**
 * The name of a {@link ProcessionPrototype | prototype:ProcessionPrototype}.
 */
type ProcessionID = string;
/**
 * Describes one aspect of a procession. Animation and picture are interchangeable for types that require it.
 *
 * Loaded as one of the procession layers, based on the value of the `type` key.
 * @example ```
{
  type = "pod-movement",
  frames =
  {
    { timestamp = 700 , tilt = 0.0               , tilt_t = 0 },
    { timestamp = 700 , offset = {0, 0 - 500}    , offset_t = {0, -40} },
    { timestamp = 900 , offset = {15, -60 - 500} , offset_t = {-10, -10} },
    { timestamp = 900 , opacity = 1.0 },
    { timestamp = 960 , tilt = 0.05              , tilt_t = -0.03 },
    { timestamp = 1050, tilt = 0.25              , tilt_t = 0 },
    { timestamp = 1050, offset = {40, -70 - 500} , offset_t = {-1, 0} },
    { timestamp = 1050, opacity = 0.0 },
    { timestamp = 700 , offset_rate = 0 },
    { timestamp = 1050, offset_rate = 1.0 }
  }
}
```
 */
type ProcessionLayer = /**
 * Loaded when the `type` is `"pod-distance-traveled"`. Add to distance traveled by the pod. Used by other visual layers. single layer of this type is allowed per ProcessionPrototype.
 */
PodDistanceTraveledProcessionLayer | /**
 * Loaded when the `type` is `"pod-movement"`. Defines the timeline for the pod movement and rotation. A single layer of this type is allowed per ProcessionPrototype.
 */
PodMovementProcessionLayer | /**
 * Loaded when the `type` is `"pod-opacity"`. Defines the outside and cutscene opacity of the pod and strength of surface lighting. A single layer of this type is allowed per ProcessionPrototype.
 */
PodOpacityProcessionLayer | /**
 * Loaded when the `type` is `"single-graphic"`. Paints a sprite over the cargo pod.
 */
SingleGraphicProcessionLayer | /**
 * Loaded when the `type` is `"cover-graphic"`. Paints a tiling sprite over the entire screen. Optionally can mask nearby area or far area.
 */
CoverGraphicProcessionLayer | /**
 * Loaded when the `type` is `"tint"`. Tints the whole surface with a color.
 */
TintProcessionLayer | /**
 * Loaded when the `type` is `"pod-animation"`. Defines an override graphic for the pod within the given range.
 */
PodAnimationProcessionLayer;
/**
 * The name of an {@link ProcessionLayerInheritanceGroup | prototype:ProcessionLayerInheritanceGroup}.
 */
type ProcessionLayerInheritanceGroupID = string;
/**
 * Lists arrivals and departures available for travel to a given surface.
 */
interface ProcessionSet {
    arrival: ProcessionID[];
    departure: ProcessionID[];
}
/**
 * A wrapper for a collection of {@link ProcessionLayers | prototype:ProcessionLayer}.
 */
interface ProcessionTimeline {
    audio_events?: ProcessionAudioEvent[];
    /**
     * During procession, the pod will at some point start being drawn above the rest of the game:
     *
     * - When ascending this tick will go from world to above.
     *
     * - When descending this tick will go from above to world.
     *
     * Notably, LUT override won't be applied until the pod is drawn above the game.
     */
    draw_switch_tick?: MapTick;
    /**
     * The time to play this cutscene regardless of individual layer durations.
     */
    duration: MapTick;
    /**
     * The real duration of the intermezzo playing will be below this value.
     */
    intermezzo_max_duration?: MapTick;
    /**
     * The real duration of the intermezzo playing will be above this value.
     */
    intermezzo_min_duration?: MapTick;
    layers: ProcessionLayer[];
    /**
     * Time to initiate usage specific actions:
     *
     * - Ascending animation will detach from rocket on this tick.
     *
     * - Descending animation will request hatch to be opened.
     */
    special_action_tick?: MapTick;
}
type ProductPrototype = /**
 * Loaded when the `type` is `"item"`.
 */
ItemProductPrototype | /**
 * Loaded when the `type` is `"fluid"`.
 */
FluidProductPrototype;
interface ProductPrototypeBase {
    /**
     * Value between 0 and 1. When a product has probability set, a probability roll is performed when trying to give product: if probability roll fails then product is not given. This value controls threshold of the independent probability roll, which means if there are multiple products to be given, they may use different roll value causing products to all be given, some of them given or none of them given at all.
     */
    independent_probability?: double;
    /**
     * A range of values where lower end is at at least at value of 0 and upper end is at most at value of 1. This range is used as part of shared probability test: When a set of products is attempted to be given, there is a single random generator roll performed that gives a value from range `[0, 1)`. This rolled value is compared to ranges of all products that are given at the same time. In order for the product to be given, the roll must test to be within this range, meaning `roll >= min && roll < max` must be true. If the test fails, then the product is not given.
     *
     * Note: for a product to be given, both independent_probability test and shared_probability tests must pass. That means probability values seen in gui are equal to `independent_probability * (shared_probability.max - shared_probability.min)`
     *
     * Note: ranges between different products are independent, that means they are allowed to overlap. This may be used to create set of products that are always given in pairs if ranges are equal or to make products that are given exclusively (one or the other) if the ranges do not overlap.
     */
    shared_probability?: SharedProbabilityDefinition;
    /**
     * When hovering over a recipe in the crafting menu the recipe tooltip will be shown. An additional item tooltip will be shown for every product, as a separate tooltip, if the item tooltip has a description and/or properties to show and if `show_details_in_recipe_tooltip` is `true`.
     */
    show_details_in_recipe_tooltip?: boolean;
}
interface ProductionHealthEffect {
    /**
     * Defaults to "physical" damage.
     */
    damage_type?: DamageTypeID;
    not_producing?: float;
    producing?: float;
}
/**
 * Specifies how the entity will utilize this fluidbox. `input-output` should only be used for boilers in fluid heating mode.
 */
type ProductionType = 'none' | 'input' | 'input-output' | 'output';
interface ProgrammableSpeakerInstrument {
    name: string;
    /**
     * Cannot be an empty array.
     */
    notes: ProgrammableSpeakerNote[];
}
interface ProgrammableSpeakerNote {
    /**
     * Cannot contain aggregations.
     *
     * One of `sound` or `cyclic_sound` must be defined. Both cannot be defined together.
     */
    cyclic_sound?: CyclicSound;
    name: string;
    /**
     * Cannot contain aggregation.
     *
     * One of `sound` or `cyclic_sound` must be defined. Both cannot be defined together.
     */
    sound?: Sound;
}
/**
 * Root style: `"progressbar"`
 */
interface ProgressBarStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    bar?: ElementImageSet;
    /**
     * Required on the root style.
     */
    bar_background?: ElementImageSet;
    /**
     * The thickness of the bar, not the horizontal size.
     *
     * Required on the root style.
     */
    bar_width?: uint32;
    /**
     * Required on the root style.
     */
    color?: Color;
    /**
     * Required on the root style.
     */
    embed_text_in_bar?: boolean;
    filled_font_color?: Color;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    font_color?: Color;
    /**
     * Required on the root style.
     */
    other_colors?: OtherColors[];
    /**
     * Required on the root style.
     */
    side_text_padding?: int16;
    type: 'progressbar_style';
}
interface ProjectileAttackParameters extends BaseAttackParameters {
    apply_projection_to_projectile_creation_position?: boolean;
    /**
     * When used with `projectile_creation_parameters`, this offsets what the turret's sprite looks at. Setting to `{0,1}` will cause the turret to aim one tile up from the target but the projectile will still aim for the entity. Can be used to give the illusion of height but can also confuse aim logic when set too high.
     *
     * When used without `projectile_creation_parameters`, this sets the turret's rotation axis.
     */
    projectile_center?: Vector;
    projectile_creation_distance?: float;
    /**
     * Used to shoot from multiple points. The turret will look at the enemy as normal but the bullet will spawn from a random offset position. Can be used to create multi-barreled weapons.
     */
    projectile_creation_offsets?: Vector[];
    /**
     * Used to shoot projectiles from arbitrary points. Used by worms. If not set then the launch positions are calculated using `projectile_center` and `projectile_creation_distance`.
     */
    projectile_creation_parameters?: CircularProjectileCreationSpecification;
    /**
     * Used to shoot from different sides of the turret. Setting to `0.25` shoots from the right side, `0.5` shoots from the back, and `0.75` shoots from the left. The turret will look at the enemy as normal but the bullet will spawn from the offset position. Can be used to create right-handed weapons.
     */
    projectile_orientation_offset?: RealOrientation;
    /**
     * Used to show bullet shells/casings being ejected from the gun, see {@link artillery shell casings | https://factorio.com/blog/post/fff-345}.
     */
    shell_particle?: CircularParticleCreationSpecification;
    type: 'projectile';
}
interface ProjectileTriggerDelivery extends TriggerDeliveryItem {
    /**
     * Maximum deviation of the projectile from source orientation, in +/- (`x radians / 2`). Example: `3.14 radians -> +/- (180° / 2)`, meaning up to 90° deviation in either direction of rotation.
     */
    direction_deviation?: float;
    /**
     * If `true`, the projectile will inherit any positive speed component from the source entity's movement toward the target.
     */
    inherit_speed?: boolean;
    max_range?: double;
    min_range?: double;
    /**
     * Name of a {@link ProjectilePrototype | prototype:ProjectilePrototype}.
     */
    projectile: EntityID;
    /**
     * The maximum deviation of the projectile maximum range from `max_range` is `max_range × range_deviation ÷ 2`. This means a deviation of `0.5` will appear as a maximum of `0.25` (25%) deviation of an initial range goal. Post-deviation range may exceed `max_range` or be less than `min_range`.
     */
    range_deviation?: float;
    /**
     * Starting speed in tiles per tick.
     */
    starting_speed: float;
    starting_speed_deviation?: float;
    type: 'projectile';
}
/**
 * Used by {@link UnitPrototype | prototype:UnitPrototype}.
 */
interface PrototypeStrafeSettings {
    /**
     * Must be between 0 and 1 inclusive.
     */
    clockwise_chance?: float;
    face_target?: boolean;
    /**
     * Must be between 0 and max_distance inclusive.
     */
    ideal_distance?: double;
    /**
     * Must be between between 0 and 1 inclusive.
     */
    ideal_distance_importance?: float;
    /**
     * Must be between 0 and ideal_distance_importance inclusive.
     */
    ideal_distance_importance_variance?: float;
    /**
     * Must be >= `0`.
     */
    ideal_distance_tolerance?: double;
    /**
     * Must be >= `0`.
     */
    ideal_distance_variance?: double;
    /**
     * Must be >= `0`.
     */
    max_distance?: double;
}
interface PuddleTileEffectParameters {
    puddle_noise_texture: EffectTexture;
    /**
     * Only loaded, and mandatory if `water_effect_parameters` is not defined. Must be name of a {@link TileEffectDefinition | prototype:TileEffectDefinition} which has `shader` set to `"water"`.
     */
    water_effect?: TileEffectDefinitionID;
    water_effect_parameters?: WaterTileEffectParameters;
}
interface PumpWagonConnectionGraphics {
    base?: BasePumpWagonConnectionAnimations;
    /**
     * Value between 0 and 1 (both exclusive). The base animation will play up until the connecting progress reaches the value. Needs to be less than `clamp_animation_starts_at_progress`. The arm (`part_1` and `part_2`) will rotate and extend in the time in between.
     */
    base_animation_finished_at_progress?: double;
    /**
     * Value between 0 and 1 (both exclusive). The clamp animation will play up starting when the connecting progress reaches the value. Needs to be larger than `base_animation_finished_at_progress`. The arm (`part_1` and `part_2`) will rotate and extend in the time in between.
     */
    clamp_animation_starts_at_progress?: double;
    clamp_y_shift?: float;
    height_diff_to_wagon?: float;
    part1_to_2_shift?: Vector;
    /**
     * Adjusts where the sprites will be cropped
     */
    part2_crop_adjustment?: float;
    /**
     * Adjusts where the sprites will be cropped
     */
    part2_shadow_crop_adjustment?: float;
    /**
     * Rotating top part.
     */
    part_1?: RotatedSprite;
    part_1_shadow?: RotatedSprite;
    /**
     * Rotating arm.
     */
    part_2?: RotatedSprite;
    part_2_shadow?: RotatedSprite;
    /**
     * Projected render rest position of `suction_clamp` relative to the parent pump position.
     */
    resting_position_shift?: PumpWagonConnectionShift4Way;
    shadow_shift?: Vector;
    suction_clamp?: Animation;
    suction_clamp_shadow?: Animation;
    /**
     * Relative projected render position of `part_1` to the parent pump position.
     */
    top_pivot_shift?: PumpWagonConnectionShift4Way;
}
interface PumpWagonConnectionShift4Way {
    east: Vector;
    north: Vector;
    south: Vector;
    west: Vector;
}
/**
 * The push back effect used by the {@link discharge defense | https://wiki.factorio.com/Discharge_defense}.
 *
 * Aims to push the target entity away from the source entity by the `distance` from the target entity's current position. Searches within double the `distance` from the pushed to position for the nearest non-colliding position for the target entity to be teleported too. If no valid non-colliding position is found or the target is not teleportable, then no push back occurs.
 */
interface PushBackTriggerEffectItem extends TriggerEffectItem {
    distance: float;
    type: 'push-back';
}
/**
 * The name of a {@link QualityPrototype | prototype:QualityPrototype}.
 * @example ```
"rare"
```
 * @example ```
"legendary"
```
 */
type QualityID = string;
/**
 * Root style: `"radiobutton"`
 */
interface RadioButtonStyleSpecification extends StyleWithClickableGraphicalSetSpecification {
    /**
     * Required on the root style.
     */
    disabled_font_color?: Color;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    font_color?: Color;
    /**
     * Required on the root style.
     */
    text_padding?: uint32;
    type: 'radiobutton_style';
}
/**
 * Sprite to be shown around the entity when it is selected/held in the cursor.
 * @example ```
radius_visualisation_specification =
{
  sprite =
  {
    filename = "__base__/graphics/entity/electric-mining-drill/electric-mining-drill-radius-visualization.png",
    size = 10
  },
  distance = 5,
  offset = {0, -5}
}
```
 */
interface RadiusVisualisationSpecification {
    /**
     * Must be greater than or equal to 0.
     *
     * This distance is silently overwritten by prototypes with a custom distance: {@link AgriculturalTowerPrototype::radius | prototype:AgriculturalTowerPrototype::radius}, {@link AsteroidCollectorPrototype::collection_radius | prototype:AsteroidCollectorPrototype::collection_radius}, {@link BeaconPrototype::supply_area_distance | prototype:BeaconPrototype::supply_area_distance}, {@link ElectricPolePrototype::supply_area_distance | prototype:ElectricPolePrototype::supply_area_distance}, {@link MiningDrillPrototype::resource_searching_radius | prototype:MiningDrillPrototype::resource_searching_radius}.
     */
    distance?: double;
    /**
     * Each value must be >= 0.01.
     *
     * If value is not provided for a quality, then `1` will be used as a multiplier instead.
     *
     * This does not affect the visualisation of prototypes with a custom distance specification because their distance automatically scales based on quality: agricultural tower (no quality scaling), {@link asteroid collector | prototype:QualityPrototype::asteroid_collector_collection_radius_bonus}, {@link beacon | prototype:QualityPrototype::beacon_supply_area_distance_bonus}, cargo landing pad (no quality scaling), {@link electric pole | prototype:QualityPrototype::electric_pole_supply_area_distance_bonus}, and {@link mining drill | prototype:QualityPrototype::mining_drill_mining_radius_bonus}.
     */
    distance_quality_multiplier?: LuaTable<QualityID, double>;
    draw_in_cursor?: boolean;
    draw_on_selection?: boolean;
    /**
     * Offset of the sprite from the position of the entity. The offset is rotated by the entity's current direction.
     *
     * This offset is silently overwritten by prototypes with a custom offset: {@link MiningDrillPrototype::resource_searching_offset | prototype:MiningDrillPrototype::resource_searching_offset}.
     */
    offset?: Vector;
    /**
     * The sprite to show.
     *
     * This sprite is silently overwritten by prototypes with a custom radius picture: {@link AgriculturalTowerPrototype::radius_visualisation_picture | prototype:AgriculturalTowerPrototype::radius_visualisation_picture}, {@link AsteroidCollectorPrototype::radius_visualisation_picture | prototype:AsteroidCollectorPrototype::radius_visualisation_picture}, {@link BeaconPrototype::radius_visualisation_picture | prototype:BeaconPrototype::radius_visualisation_picture}, {@link CargoLandingPadPrototype::radius_visualisation_picture | prototype:CargoLandingPadPrototype::radius_visualisation_picture}, {@link ElectricPolePrototype::radius_visualisation_picture | prototype:ElectricPolePrototype::radius_visualisation_picture}, {@link MiningDrillPrototype::radius_visualisation_picture | prototype:MiningDrillPrototype::radius_visualisation_picture}.
     */
    sprite?: Sprite;
}
interface RailFenceDirectionSet {
    east?: SpriteVariations;
    north?: SpriteVariations;
    northeast?: SpriteVariations;
    northwest?: SpriteVariations;
    south?: SpriteVariations;
    southeast?: SpriteVariations;
    southwest?: SpriteVariations;
    west?: SpriteVariations;
}
/**
 * Used for graphics by {@link RailPrototype | prototype:RailPrototype}.
 */
interface RailFenceGraphicsSet {
    back_fence_render_layer?: RenderLayer;
    back_fence_render_layer_secondary?: RenderLayer;
    front_fence_render_layer?: RenderLayer;
    front_fence_render_layer_secondary?: RenderLayer;
    /**
     * Must be 2 or 4.
     */
    segment_count: uint8;
    side_A: RailFencePictureSet;
    side_B: RailFencePictureSet;
}
interface RailFencePictureSet {
    ends: [
        RailFenceDirectionSet,
        RailFenceDirectionSet,
        RailFenceDirectionSet,
        RailFenceDirectionSet
    ];
    ends_upper?: [
        RailFenceDirectionSet,
        RailFenceDirectionSet,
        RailFenceDirectionSet,
        RailFenceDirectionSet
    ];
    fence: RailFenceDirectionSet;
    fence_upper?: RailFenceDirectionSet;
}
interface RailPictureSet {
    back_rail_endings?: Sprite16Way;
    east: RailPieceLayers;
    fog_mask?: RailsFogMaskDefinitions;
    front_rail_endings?: Sprite16Way;
    north: RailPieceLayers;
    northeast: RailPieceLayers;
    northwest: RailPieceLayers;
    /**
     * Can be used to load rail endings instead of the front and back variants.
     *
     * Only loaded if `front_rail_endings` or `back_rail_endings` are not defined.
     */
    rail_endings?: Sprite16Way;
    render_layers: RailRenderLayers;
    secondary_render_layers?: RailRenderLayers;
    /**
     * Must contain exactly 16 directions and 6 frames.
     */
    segment_visualisation_endings?: RotatedAnimation;
    slice_origin?: RailsSliceOffsets;
    south: RailPieceLayers;
    southeast: RailPieceLayers;
    southwest: RailPieceLayers;
    west: RailPieceLayers;
}
/**
 * Used for graphics by {@link RailPrototype | prototype:RailPrototype} and {@link RailRemnantsPrototype | prototype:RailRemnantsPrototype}.
 */
interface RailPieceLayers {
    /**
     * Must have same number of variations as `metals` or be empty.
     */
    backplates?: SpriteVariations;
    /**
     * May not have more than 16 variations.
     */
    metals?: SpriteVariations;
    segment_visualisation_middle?: Sprite;
    shadow_mask?: Sprite;
    shadow_subtract_mask?: Sprite;
    /**
     * May not have more than 16 variations.
     */
    stone_path?: SpriteVariations;
    /**
     * May not have more than 16 variations.
     */
    stone_path_background?: SpriteVariations;
    /**
     * May not have more than 16 variations.
     */
    ties?: SpriteVariations;
    underwater_structure?: Sprite;
    water_reflection?: Sprite;
}
interface RailPlannerAllowElevatedRailsModifier extends BoolModifier {
    type: 'rail-planner-allow-elevated-rails';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface RailRenderLayers {
    back_end?: RenderLayer;
    front_end?: RenderLayer;
    metal?: RenderLayer;
    screw?: RenderLayer;
    stone_path?: RenderLayer;
    stone_path_lower?: RenderLayer;
    tie?: RenderLayer;
    underwater_layer_offset?: int8;
}
interface RailSignalColorToFrameIndex {
    blue?: uint8;
    green?: uint8;
    none?: uint8;
    red?: uint8;
    yellow?: uint8;
}
interface RailSignalLightDefinition {
    light: LightDefinition;
    shift?: Vector;
}
interface RailSignalLights {
    blue?: RailSignalLightDefinition;
    green?: RailSignalLightDefinition;
    red?: RailSignalLightDefinition;
    yellow?: RailSignalLightDefinition;
}
interface RailSignalPictureSet {
    circuit_connector?: CircuitConnectorDefinition[];
    lights: RailSignalLights;
    rail_piece?: RailSignalStaticSpriteLayer;
    selection_box_shift?: Vector[];
    signal_color_to_structure_frame_index: RailSignalColorToFrameIndex;
    structure: RotatedAnimation;
    structure_align_to_animation_index?: uint8[];
    structure_render_layer?: RenderLayer;
    upper_rail_piece?: RailSignalStaticSpriteLayer;
}
interface RailSignalStaticSpriteLayer {
    align_to_frame_index?: uint8[];
    hide_if_not_connected_to_rails?: boolean;
    hide_if_simulation?: boolean;
    render_layer?: RenderLayer;
    /**
     * Must be an empty array or contain exactly 16 values.
     */
    shifts?: MapPosition[];
    sprites: Animation;
}
interface RailSupportGraphicsSet {
    render_layer?: RenderLayer;
    structure: RotatedSprite;
    underwater_layer_offset?: int8;
    underwater_structure?: RotatedSprite;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface RailSupportOnDeepOilOceanModifier extends BoolModifier {
    type: 'rail-support-on-deep-oil-ocean';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface RailsFogMaskDefinitions {
    east?: FogMaskShapeDefinition;
    north?: FogMaskShapeDefinition;
    south?: FogMaskShapeDefinition;
    west?: FogMaskShapeDefinition;
}
interface RailsSliceOffsets {
    east?: Vector;
    north?: Vector;
    south?: Vector;
    west?: Vector;
}
/**
 * Define a numerical property in terms of minimum and maximum to be used as a randomly chosen value in that range (inclusively).
 *
 * The maximum cannot be less than the minimum.
 */
type RandomRange = /**
 * First number is the minimum, second is the maximum.
 */
[
    uint8,
    uint8
] | /**
 * The same minimum and maximum.
 */
uint8;
type RangeMode = 'center-to-center' | 'bounding-box-to-bounding-box' | 'center-to-bounding-box';
type RangedValue = [
    float,
    float
] | float;
/**
 * The smooth orientation. It is a `float` in the range `[0, 1)` that covers a full circle, starting at the top and going clockwise.
 *
 * This means a value of `0` indicates "north", a value of `0.5` indicates "south". For example then, a value of `0.625` would indicate "south-west", and a value of `0.875` would indicate "north-west".
 */
type RealOrientation = float;
/**
 * The name of a {@link RecipeCategory | prototype:RecipeCategory}.
 * @example ```
"crafting"
```
 * @example ```
"smelting"
```
 */
type RecipeCategoryID = string;
/**
 * The name of a {@link RecipePrototype | prototype:RecipePrototype}.
 * @example ```
"electronic-circuit"
```
 * @example ```
"kovarex-enrichment-process"
```
 */
type RecipeID = string;
/**
 * If no tint is specified, the machine falls back to {@link WorkingVisualisations::default_recipe_tint | prototype:WorkingVisualisations::default_recipe_tint}.
 */
interface RecipeTints {
    primary?: Color;
    quaternary?: Color;
    secondary?: Color;
    tertiary?: Color;
}
/**
 * The render layer specifies the order of the sprite when rendering, most of the objects have it hardcoded in the source, but some are configurable. The union contains valid values from lowest to highest.
 *
 * Note: `decals` is used as special marker for {@link DecorativePrototype::render_layer | prototype:DecorativePrototype::render_layer}. When used elsewhere, the sprites will draw over the terrain.
 */
type RenderLayer = 'zero' | 'background-transitions' | 'under-tiles' | 'decals' | 'above-tiles' | 'ground-layer-1' | 'ground-layer-2' | 'ground-layer-3' | 'ground-layer-4' | 'ground-layer-5' | 'lower-radius-visualization' | 'radius-visualization' | 'transport-belt-integration' | 'resource' | 'building-smoke' | 'rail-stone-path-lower' | 'rail-stone-path' | 'rail-tie' | 'decorative' | 'ground-patch' | 'ground-patch-higher' | 'ground-patch-higher2' | 'rail-chain-signal-metal' | 'rail-screw' | 'rail-metal' | 'remnants' | 'floor' | 'transport-belt' | 'transport-belt-endings' | 'floor-mechanics-under-corpse' | 'corpse' | 'floor-mechanics' | 'item' | 'transport-belt-reader' | 'lower-object' | 'transport-belt-circuit-connector' | 'lower-object-above-shadow' | 'lower-object-overlay' | 'object-under' | 'object' | 'cargo-hatch' | 'higher-object-under' | 'higher-object-above' | 'train-stop-top' | 'item-in-inserter-hand' | 'above-inserters' | 'wires' | 'under-elevated' | 'elevated-rail-stone-path-lower' | 'elevated-rail-stone-path' | 'elevated-rail-tie' | 'elevated-rail-screw' | 'elevated-rail-metal' | 'elevated-rail-above-metal' | 'elevated-lower-object' | 'elevated-object' | 'elevated-higher-object' | 'fluid-visualization' | 'wires-above' | 'entity-info-icon' | 'entity-info-icon-above' | 'explosion' | 'projectile' | 'smoke' | 'air-object' | 'air-entity-info-icon' | 'light-effect' | 'selection-box' | 'higher-selection-box' | 'collision-selection-box' | 'arrow' | 'cursor';
/**
 * Defines the amount of an item required to research one unit of a {@link technology | prototype:TechnologyPrototype}. The first member of the tuple is the name of a {@link ItemPrototype | prototype:ItemPrototype} and the second is the amount. Amount must not be 0.
 * @example ```
{"automation-science-pack", 1}
```
 */
type ResearchIngredient = [
    ItemID,
    uint16
];
interface ResearchTechnologyTipTrigger {
    technology: TechnologyID;
    type: 'research';
}
interface ResearchWithSciencePackTipTrigger {
    science_pack: ItemID;
    type: 'research-with-science-pack';
}
/**
 * Resistances to certain types of attacks from enemy, and physical damage. See {@link Damage | https://wiki.factorio.com/Damage}.
 * @example ```
resistances =
{
  {
    type = "physical",
    decrease = 6,
    percent = 30
  },
  {
    type = "explosion",
    decrease = 20,
    percent = 30
  },
  {
    type = "acid",
    decrease = 3,
    percent = 30
  },
  {
    type = "fire",
    decrease = 0,
    percent = 30
  }
}
```
 */
interface Resistance {
    /**
     * The {@link flat resistance | https://wiki.factorio.com/Damage#Decrease.2C_or_.22flat.22_resistance} to the given damage type. (Higher is better)
     */
    decrease?: float;
    /**
     * The {@link percentage resistance | https://wiki.factorio.com/Damage#Percentage_resistance} to the given damage type. Expected range is from 0 to 100, e.g. 50 is 50%. (Higher is better.)
     */
    percent?: float;
    type: DamageTypeID;
}
/**
 * The name of a {@link ResourceCategory | prototype:ResourceCategory}.
 * @example ```
"basic-solid"
```
 * @example ```
"basic-fluid"
```
 */
type ResourceCategoryID = string;
type RichTextSetting = 'enabled' | 'disabled' | 'highlight';
interface RobotDoorSpecification {
    /**
     * Drawn when a robot brings/takes items from this entity.
     */
    animation?: Animation;
    /**
     * Played when a robot brings/takes items from this entity. Only loaded if `animation` is defined.
     */
    animation_sound?: Sound;
    /**
     * The offset from the center of this entity where a robot visually brings/takes items.
     */
    location_offset?: Vector;
    opened_duration?: uint8;
}
interface RollingStockRotatedSlopedGraphics {
    rotated: RotatedSprite;
    slope_angle_between_frames?: double;
    slope_back_equals_front?: boolean;
    sloped?: RotatedSprite;
}
interface RotateEntityTipTrigger extends CountBasedTipTrigger {
    type: 'rotate-entity';
}
interface RotatedAnimation extends AnimationParameters {
    /**
     * Used to fix the inconsistency of direction of the entity in 3d when rendered and direction on the screen (where the 45 degree angle for projection is used).
     *
     * Only loaded if `layers` is not defined.
     */
    apply_projection?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     */
    counterclockwise?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     *
     * The sequential animation instance is loaded equal to the entities direction within the `direction_count` setting.
     *
     * Direction count to {@link defines.direction | runtime:defines.direction} (animation sequence number):
     *
     * - `1`: North (1)
     *
     * - `2`: North (1), South (2)
     *
     * - `4`: North (1), East (2), South (3), West (4)
     *
     * - `8`: North (1), Northeast (2), East (3), Southeast (4), South (5), Southwest (6), West (7), Northwest (8)
     */
    direction_count?: uint32;
    /**
     * Only loaded, and mandatory if `layers`, `stripes`, and `filenames` are not defined.
     *
     * The path to the sprite file to use.
     */
    filename?: FileName;
    /**
     * Only loaded if both `layers` and `stripes` are not defined.
     */
    filenames?: FileName[];
    /**
     * If this property is present, all RotatedAnimation definitions have to be placed as entries in the array, and they will all be loaded from there. `layers` may not be an empty table. Each definition in the array may also have the `layers` property.
     *
     * If this property is present, all other properties, including those inherited from AnimationParameters, are ignored.
     */
    layers?: RotatedAnimation[];
    /**
     * Only loaded if `layers` is not defined. Mandatory if `filenames` is defined.
     */
    lines_per_file?: uint32;
    /**
     * Only loaded if `layers` is not defined.
     */
    middle_orientation?: RealOrientation;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Automatically clamped to be between `0` and `1`.
     */
    orientation_range?: float;
    /**
     * Only loaded if `layers` is not defined. Mandatory if `filenames` is defined.
     */
    slice?: uint32;
    /**
     * Only loaded if `layers` is not defined.
     */
    still_frame?: uint32;
    /**
     * Only loaded if `layers` is not defined.
     */
    stripes?: Stripe[];
}
/**
 * A map of rotated animations for all 8 directions of the entity. If this is loaded as a single RotatedAnimation, it applies to all directions.
 *
 * Any direction that is not defined defaults to the rotated animation of the opposite direction. If that is also not defined, it defaults to the north rotated animation.
 */
type RotatedAnimation8Way = {
    east?: RotatedAnimation;
    north: RotatedAnimation;
    north_east?: RotatedAnimation;
    north_west?: RotatedAnimation;
    south?: RotatedAnimation;
    south_east?: RotatedAnimation;
    south_west?: RotatedAnimation;
    west?: RotatedAnimation;
} | RotatedAnimation;
type RotatedAnimationVariations = RotatedAnimation | RotatedAnimation[];
/**
 * Specifies series of sprites used to visualize different rotations of the object.
 * @example ```
pictures =
{
  layers =
  {
    {
      filename = "__base__/graphics/entity/radar/radar.png",
      priority = "low",
      width = 196,
      height = 254,
      apply_projection = false,
      direction_count = 64,
      line_length = 8,
      shift = util.by_pixel(1, -16),
      scale = 0.5
    },
    {
      filename = "__base__/graphics/entity/radar/radar-shadow.png",
      priority = "low",
      width = 343,
      height = 186,
      apply_projection = false,
      direction_count = 64,
      line_length = 8,
      shift = util.by_pixel(39.25,3),
      draw_as_shadow = true,
      scale = 0.5
    }
  }
}
```
 */
interface RotatedSprite extends SpriteParameters {
    /**
     * Only loaded if `layers` is not defined.
     */
    allow_low_quality_rotation?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Used to fix the inconsistency of direction of the entity in 3d when rendered and direction on the screen (where the 45 degree angle for projection is used).
     */
    apply_projection?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     */
    back_equals_front?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Set to `true` to indicate sprites in the spritesheet are in counterclockwise order.
     */
    counterclockwise?: boolean;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Number of slices this is sliced into when using the "optimized atlas packing" option. If you are a modder, you can just ignore this property. Example: If this is 4, the sprite will be sliced into a 4x4 grid.
     */
    dice?: SpriteSizeType;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Same as `dice` above, but this specifies only how many slices there are on the x axis.
     */
    dice_x?: SpriteSizeType;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Same as `dice` above, but this specifies only how many slices there are on the y axis.
     */
    dice_y?: SpriteSizeType;
    /**
     * Only loaded, and mandatory if `layers` is not defined.
     *
     * Count of direction (frames) specified.
     */
    direction_count?: uint16;
    /**
     * Only loaded if `layers` is not defined.
     *
     * The path to the sprite file to use.
     */
    filename?: FileName;
    /**
     * Only loaded, and mandatory if both `layers` and `filename` are not defined.
     */
    filenames?: FileName[];
    /**
     * A list of overrides and customizations for each specific frame within the rotated sprite. This can be used to adjust each individual frame's width, height, and other properties. If this property is present, then it must contain at least as many `RotatedSpriteFrame` as there are sprites in this RotatedSprite.
     */
    frames?: RotatedSpriteFrame[];
    /**
     * Only loaded if `layers` is not defined.
     *
     * Unused.
     */
    generate_sdf?: boolean;
    /**
     * If this property is present, all RotatedSprite definitions have to be placed as entries in the array, and they will all be loaded from there. `layers` may not be an empty table. Each definition in the array may also have the `layers` property.
     *
     * If this property is present, all other properties, including those inherited from SpriteParameters, are ignored.
     */
    layers?: RotatedSprite[];
    /**
     * Only loaded if `layers` is not defined.
     *
     * Once the specified number of pictures is loaded, other pictures are loaded on other line. This is to allow having more sprites in matrix, to input files with too high width. The game engine limits the width of any input files to 8192px, so it is compatible with most graphics cards. 0 means that all the pictures are in one horizontal line.
     */
    line_length?: uint32;
    /**
     * Only loaded if `layers` is not defined. Mandatory if `filenames` is defined.
     */
    lines_per_file?: uint64;
}
/**
 * Specifies frame-specific properties of an individual sprite within a RotatedSprite set. Some properties are absolute values, and some are relative and inherited from the parent RotatedSprite prototype definition.
 */
interface RotatedSpriteFrame {
    /**
     * Height of the sprite in pixels, from 0-4096. If not defined, inherits the height of the parent RotatedSprite.
     */
    height?: SpriteSizeType;
    /**
     * The shift in tiles of this specific frame, relative to the shift of the parent RotatedSprite. `util.by_pixel()` can be used to divide the shift by 32 which is the usual pixel height/width of 1 tile in normal resolution. Note that 32 pixel tile height/width is not enforced anywhere - any other tile height or width is also possible.
     */
    shift?: Vector;
    /**
     * Width of the sprite in pixels, from 0-4096. If not defined, inherits the width of the parent RotatedSprite.
     */
    width?: SpriteSizeType;
    /**
     * The horizontal offset of the sprite relative to its specific frame within the parent RotatedSprite.
     */
    x?: SpriteSizeType;
    /**
     * The vertical offset of the sprite relative to its specific frame within the parent RotatedSprite.
     */
    y?: SpriteSizeType;
}
interface ScriptTriggerEffectItem extends TriggerEffectItem {
    /**
     * Event to be raised. When set, that event will be raised instead of {@link on_script_trigger_effect | runtime:on_script_trigger_effect}.
     */
    custom_event?: CustomEventID;
    /**
     * The effect ID that will be provided in {@link on_script_trigger_effect | runtime:on_script_trigger_effect}.
     */
    effect_id: string;
    type: 'script';
}
/**
 * Triggered only by calling {@link LuaForce::script_trigger_research | runtime:LuaForce::script_trigger_research}. Can be used to show custom scripted triggers in the technology GUI.
 */
interface ScriptedTechnologyTrigger {
    /**
     * Path to the icon file.
     *
     * Only loaded if `icons` is not defined.
     */
    icon?: FileName;
    /**
     * The size of the square icon, in pixels. E.g. `32` for a 32px by 32px icon. Must be larger than `0`.
     *
     * Only loaded if `icons` is not defined.
     */
    icon_size?: SpriteSizeType;
    /**
     * Can't be an empty array.
     */
    icons?: IconData[];
    trigger_description?: LocalisedString;
    type: 'scripted';
}
interface ScrollBarStyleSpecification extends BaseStyleSpecification {
    background_graphical_set?: ElementImageSet;
    thumb_button_style?: ButtonStyleSpecification;
}
/**
 * Root style: `"scroll_pane"`
 */
interface ScrollPaneStyleSpecification extends BaseStyleSpecification {
    always_draw_borders?: boolean;
    /**
     * Required on the root style.
     */
    background_graphical_set?: ElementImageSet;
    dont_force_clipping_rect_for_contents?: boolean;
    extra_bottom_margin_when_activated?: int32;
    extra_bottom_padding_when_activated?: int32;
    extra_left_margin_when_activated?: int32;
    extra_left_padding_when_activated?: int32;
    /**
     * Sets `extra_top_margin_when_activated`, `extra_bottom_margin_when_activated`, `extra_left_margin_when_activated` and `extra_right_margin_when_activated`.
     */
    extra_margin_when_activated?: int32;
    /**
     * Sets `extra_top_padding_when_activated`, `extra_bottom_padding_when_activated`, `extra_left_padding_when_activated` and `extra_right_padding_when_activated`.
     */
    extra_padding_when_activated?: int32;
    extra_right_margin_when_activated?: int32;
    extra_right_padding_when_activated?: int32;
    extra_top_margin_when_activated?: int32;
    extra_top_padding_when_activated?: int32;
    /**
     * Required on the root style.
     */
    graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    horizontal_scrollbar_style?: HorizontalScrollBarStyleSpecification;
    scrollbars_go_outside?: boolean;
    type: 'scroll_pane_style';
    /**
     * Required on the root style.
     */
    vertical_flow_style?: VerticalFlowStyleSpecification;
    /**
     * Required on the root style.
     */
    vertical_scrollbar_style?: VerticalScrollBarStyleSpecification;
}
/**
 * Used by {@link SegmentedUnitPrototype | prototype:SegmentedUnitPrototype} to define and manage the segments that make up the body of the entity.
 */
interface SegmentEngineSpecification {
    /**
     * The segments that compose the entity's body. Must contain no more than 63 entries.
     */
    segments: SegmentSpecification[];
}
/**
 * A container for a single reference to a {@link SegmentPrototype | prototype:SegmentPrototype} within a {@link SegmentEngineSpecification | prototype:SegmentEngineSpecification}.
 */
interface SegmentSpecification {
    /**
     * Name of the {@link SegmentPrototype | prototype:SegmentPrototype} to use in this position.
     */
    segment: EntityID;
}
interface SelectionModeData {
    border_color: Color;
    chart_color?: Color;
    count_button_color?: Color;
    cursor_box_type: CursorBoxType;
    /**
     * Whether the list of how many entities are selected should be shown.
     */
    draw_selection_counts?: boolean;
    ended_sound?: Sound;
    entity_filter_mode?: 'whitelist' | 'blacklist';
    entity_filters?: EntityID[];
    entity_type_filters?: string[];
    /**
     * If this is `false`, using any of the mode flags `"blueprint"`, `"deconstruct"`, `"cancel-deconstruct"`, `"upgrade"`, `"cancel-upgrade"` or `"downgrade"` without also specifying another flag that selects entities will result in an error, because the selection tool cannot select any entities and this is likely undesired behavior.
     *
     * Setting this to `true` disables this error.
     */
    ignore_cannot_select_entities?: boolean;
    /**
     * If this is `false`, using any of the mode flags `"blueprint"` or `"deconstruct"` without also specifying any flag that selects tiles will result in an error, because the selection tool cannot select any tiles and this is likely undesired behavior.
     *
     * Setting this to `true` disables this error.
     */
    ignore_cannot_select_tiles?: boolean;
    mode: SelectionModeFlags;
    play_ended_sound_when_nothing_selected?: boolean;
    started_sound?: Sound;
    tile_filter_mode?: 'whitelist' | 'blacklist';
    tile_filters?: TileID[];
}
/**
 * An array containing the following values.
 *
 * Some flags only exclude objects from the selection, meaning they need to be combined with another flag to select anything.
 */
type SelectionModeFlags = (/**
 * Excludes entities and tiles that can't be selected for blueprinting.
 */
'blueprint' | /**
 * Excludes entities and tiles that can't be selected for deconstruction.
 */
'deconstruct' | /**
 * Excludes entities that can't be selected for deconstruction cancellation.
 */
'cancel-deconstruct' | /**
 * Selects items on the ground.
 */
'items' | /**
 * Selects trees.
 */
'trees' | /**
 * Selects entities which are considered {@link a building | runtime:LuaEntityPrototype::is_building}, plus landmines.
 */
'buildable-type' | /**
 * Selects no entities or tiles, but is useful to select an area.
 */
'nothing' | /**
 * Selects entities and tiles that can be built by an item.
 */
'items-to-place' | /**
 * Selects all entities.
 */
'any-entity' | /**
 * Selects all tiles.
 */
'any-tile' | /**
 * Excludes entities that have a different force than the selecting player from the selection.
 */
'same-force' | /**
 * Excludes entities that have the same force as the selecting player from the selection.
 */
'not-same-force' | /**
 * Excludes entities that are not from a friendly force from the selection.
 */
'friend' | /**
 * Excludes entities that are not from an enemy force from the selection.
 */
'enemy' | /**
 * Excludes entities that can't be selected for upgrading.
 */
'upgrade' | /**
 * Excludes entities that can't be selected for upgrade cancellation.
 */
'cancel-upgrade' | /**
 * Excludes entities that can't be selected for downgrading.
 */
'downgrade' | /**
 * Selects entities that are an {@link EntityWithHealthPrototype | prototype:EntityWithHealthPrototype}.
 */
'entity-with-health' | /**
 * Selects entities which are {@link EntityWithOwnerPrototype::is_military_target | prototype:EntityWithOwnerPrototype::is_military_target}.
 */
'is-military-target' | /**
 * Selects entities that are an {@link EntityWithOwnerPrototype | prototype:EntityWithOwnerPrototype}.
 */
'entity-with-owner' | /**
 * Excludes {@link RollingStockPrototype | prototype:RollingStockPrototype}s from the selection.
 */
'avoid-rolling-stock' | /**
 * Excludes {@link VehiclePrototype | prototype:VehiclePrototype}s from the selection.
 */
'avoid-vehicle' | 'controllable' | 'controllable-add' | 'controllable-remove' | /**
 * Selects entities that are an {@link EntityGhostPrototype | prototype:EntityGhostPrototype}.
 */
'entity-ghost' | /**
 * Selects entities that are a {@link TileGhostPrototype | prototype:TileGhostPrototype}.
 */
'tile-ghost') | (/**
 * Excludes entities and tiles that can't be selected for blueprinting.
 */
'blueprint' | /**
 * Excludes entities and tiles that can't be selected for deconstruction.
 */
'deconstruct' | /**
 * Excludes entities that can't be selected for deconstruction cancellation.
 */
'cancel-deconstruct' | /**
 * Selects items on the ground.
 */
'items' | /**
 * Selects trees.
 */
'trees' | /**
 * Selects entities which are considered {@link a building | runtime:LuaEntityPrototype::is_building}, plus landmines.
 */
'buildable-type' | /**
 * Selects no entities or tiles, but is useful to select an area.
 */
'nothing' | /**
 * Selects entities and tiles that can be built by an item.
 */
'items-to-place' | /**
 * Selects all entities.
 */
'any-entity' | /**
 * Selects all tiles.
 */
'any-tile' | /**
 * Excludes entities that have a different force than the selecting player from the selection.
 */
'same-force' | /**
 * Excludes entities that have the same force as the selecting player from the selection.
 */
'not-same-force' | /**
 * Excludes entities that are not from a friendly force from the selection.
 */
'friend' | /**
 * Excludes entities that are not from an enemy force from the selection.
 */
'enemy' | /**
 * Excludes entities that can't be selected for upgrading.
 */
'upgrade' | /**
 * Excludes entities that can't be selected for upgrade cancellation.
 */
'cancel-upgrade' | /**
 * Excludes entities that can't be selected for downgrading.
 */
'downgrade' | /**
 * Selects entities that are an {@link EntityWithHealthPrototype | prototype:EntityWithHealthPrototype}.
 */
'entity-with-health' | /**
 * Selects entities which are {@link EntityWithOwnerPrototype::is_military_target | prototype:EntityWithOwnerPrototype::is_military_target}.
 */
'is-military-target' | /**
 * Selects entities that are an {@link EntityWithOwnerPrototype | prototype:EntityWithOwnerPrototype}.
 */
'entity-with-owner' | /**
 * Excludes {@link RollingStockPrototype | prototype:RollingStockPrototype}s from the selection.
 */
'avoid-rolling-stock' | /**
 * Excludes {@link VehiclePrototype | prototype:VehiclePrototype}s from the selection.
 */
'avoid-vehicle' | 'controllable' | 'controllable-add' | 'controllable-remove' | /**
 * Selects entities that are an {@link EntityGhostPrototype | prototype:EntityGhostPrototype}.
 */
'entity-ghost' | /**
 * Selects entities that are a {@link TileGhostPrototype | prototype:TileGhostPrototype}.
 */
'tile-ghost')[];
type SemiPersistentWorldAmbientSoundDefinition = {
    delay_mean_seconds?: float;
    delay_variance_seconds?: float;
    sound: Sound;
} | Sound;
interface SendItemToOrbitTechnologyTrigger {
    item: ItemIDFilter;
    type: 'send-item-to-orbit';
}
interface SendSpidertronTipTrigger extends CountBasedTipTrigger {
    append?: boolean;
    type: 'send-spidertron';
}
type SendToOrbitMode = 'not-sendable' | 'manual' | 'automated';
/**
 * Triggered when the triggers listed in `triggers` are triggered in order.
 */
interface SequenceTipTrigger {
    /**
     * List of triggers to fulfill.
     */
    triggers: TipTrigger[];
    type: 'sequence';
}
interface SetFilterTipTrigger extends CountBasedTipTrigger {
    consecutive?: boolean;
    entity?: EntityID;
    match_type_only?: boolean;
    type: 'set-filter';
}
interface SetLogisticRequestTipTrigger extends CountBasedTipTrigger {
    entity?: EntityID;
    logistic_chest_only?: boolean;
    type: 'set-logistic-request';
}
interface SetRecipeTipTrigger extends CountBasedTipTrigger {
    any_quality?: boolean;
    consecutive?: boolean;
    machine?: EntityID;
    recipe?: RecipeID;
    type: 'set-recipe';
    uses_fluid?: boolean;
}
interface SetTileTriggerEffectItem extends TriggerEffectItem {
    apply_on_space_platform?: boolean;
    apply_projection?: boolean;
    radius: float;
    tile_collision_mask?: TileCollisionMaskConnector;
    tile_name: TileID;
    type: 'set-tile';
}
/**
 * A struct that provides access to the user-set values of startup {@link mod settings | https://wiki.factorio.com/Tutorial:Mod_settings}. It is accessible through the global object named `settings`.
 * @example ```
-- Accessing the value of a mod setting
local val = settings.startup["my-mod-setting-name"].value
```
 */
interface Settings {
    /**
     * All startup mod settings, indexed by the name of the setting.
     */
    startup: Record<string, ModSetting>;
}
/**
 * @example ```
-- What a recipe's results would look like for a probability of 0.3 to return iron and 0.7 to return copper
-- but always exactly 1 item, never no item or both items
{
  {type = "item", name = "iron-plate", amount = 1, shared_probability = {min = 0, max = 0.3}},
  {type = "item", name = "copper-plate", amount = 1, shared_probability = {min = 0.3, max = 1}},
}
```
 */
interface SharedProbabilityDefinition {
    /**
     * Upper end of the range of shared roll values that will allow product to be given. Must be >= `min` and <= `1`.
     */
    max: double;
    /**
     * Lower end of the range of shared roll values that will allow product to be given. Must be >= `0` and <= `max`.
     */
    min: double;
}
interface ShiftAnimationWaypoints {
    east: Vector[];
    north: Vector[];
    south: Vector[];
    west: Vector[];
}
interface ShootTipTrigger extends CountBasedTipTrigger {
    target?: 'enemy' | 'entity';
    type: 'shoot';
}
interface ShowExplosionOnChartTriggerEffectItem extends TriggerEffectItem {
    scale: float;
    type: 'show-explosion-on-chart';
}
interface SignalColorMapping extends SignalIDConnectorBase {
    color: Color;
}
interface SignalIDConnectorBase {
    /**
     * Name of the signal.
     */
    name: VirtualSignalID | ItemID | FluidID | RecipeID | EntityID | SpaceLocationID | AsteroidChunkID | QualityID;
    /**
     * Defaults to `normal`.
     */
    quality?: QualityID;
    type: string;
}
/**
 * An axis aligned bounding box.
 *
 * SimpleBoundingBoxes are usually specified with the short-hand notation of passing an array of exactly 2 numbers. The first position is left_top, the second position is right_bottom.
 *
 * Positive x goes towards east, positive y goes towards south. This means that the upper-left point is the least dimension in x and y, and lower-right is the greatest.
 * @example ```
{{-0.4, -0.4}, {0.4, 0.4}}
```
 * @example ```
-- long definition
{left_top = {x = -2, y = -3}, right_bottom = {x = 5, y = 8}}
```
 */
type SimpleBoundingBox = {
    left_top: MapPosition;
    right_bottom: MapPosition;
} | [
    MapPosition,
    MapPosition
];
interface SimpleModifier extends BaseModifier {
    /**
     * Modification value, which will be added to the variable it modifies.
     */
    modifier: double;
}
/**
 * Used by tips and tricks and main menu simulations. Simulations can be controlled at runtime via {@link LuaSimulation | runtime:LuaSimulation}.
 */
interface SimulationDefinition {
    /**
     * If this is true, the map of the simulation is set to be a lab-tile checkerboard in the area of `{{-20, -15},{20, 15}}` when the scenario is first initialized (before init/init_file run).
     */
    checkboard?: boolean;
    /**
     * Only applied to the simulation if a test player is created through {@link LuaSimulation::create_test_player | runtime:LuaSimulation::create_test_player}.
     */
    game_view_settings?: GameViewSettings;
    /**
     * If `save` is not given and this is true, a map gets generated by the game for use in the simulation.
     */
    generate_map?: boolean;
    hide_factoriopedia_gradient?: boolean;
    hide_health_bars?: boolean;
    /**
     * Only loaded if `init_file` is not defined.
     *
     * This code is run as a (silent) console command inside the simulation when it is first initialized. Since this is run as a console command, the restrictions of console commands apply, e.g. `require` is not available, see {@link here | auxiliary:libraries}.
     */
    init?: string;
    /**
     * This code is run as a (silent) console command inside the simulation when it is first initialized. Since this is run as a console command, the restrictions of console commands apply, e.g. `require` is not available, see {@link here | auxiliary:libraries}.
     */
    init_file?: FileName;
    /**
     * Amount of ticks that this simulation should run for before the simulation is shown to the player. These updates happen after init/init_file has been run and at the highest possible rate (> 60 UPS).
     */
    init_update_count?: uint32;
    /**
     * How long this simulation takes. In the main menu simulations, another simulation will start after this simulation ends.
     */
    length?: uint32;
    /**
     * An array of mods whose runtime scripts will be loaded for this simulation, if they are present and enabled.
     */
    mods?: string[];
    mute_alert_sounds?: boolean;
    mute_technology_finished_sound?: boolean;
    /**
     * Overrides whether a simulation has its wind sounds muted.
     *
     * Tips and Tricks simulations and Factoriopedia simulations have their wind sounds muted by default, other simulations don't.
     */
    mute_wind_sounds?: boolean;
    /**
     * If true, overrides the simulation volume set by the player in the sound settings, simply setting the volume modifier to `1`.
     */
    override_volume?: boolean;
    planet?: SpaceLocationID;
    /**
     * The save file that is used for this simulation. If not given and `generate_map` is `true`, a map is generated by the game.
     */
    save?: FileName;
    /**
     * Only loaded if `update_file` is not defined.
     *
     * This code is run as a (silent) console command inside the simulation every time the simulation is updated. Since this is run as a console command, the restrictions of console commands apply, e.g. `require` is not available, see {@link here | auxiliary:libraries}.
     */
    update?: string;
    /**
     * This code is run as a (silent) console command inside the simulation every time the simulation is updated. Since this is run as a console command, the restrictions of console commands apply, e.g. `require` is not available, see {@link here | auxiliary:libraries}.
     */
    update_file?: FileName;
    /**
     * Multiplier for the simulation volume set by the player in the sound settings.
     */
    volume_modifier?: float;
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface SingleGraphicLayerProcessionBezierControlPoint {
    /**
     * the frame of the pod animation played. Used only when 'animation_driven_by_curve' is enabled.
     */
    frame?: float;
    /**
     * `opacity` and `opacity_t` interpolate a double smoothly over time.
     */
    opacity?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    opacity_t?: double;
    /**
     * `rotation` and `rotation_t` interpolate a double smoothly over time.
     */
    rotation?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    rotation_t?: double;
    /**
     * `scale` and `scale_t` interpolate a double smoothly over time.
     */
    scale?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    scale_t?: double;
    /**
     * `shift` and `shift_t` interpolate a vector smoothly over time using `shift_rate` and `shift_rate_t` for a 0-1 rate curve.
     *
     * Vector value.
     */
    shift?: Vector;
    /**
     * Rate 0-1 value.
     */
    shift_rate?: double;
    /**
     * Rate tangent.
     */
    shift_rate_t?: double;
    /**
     * Vector tangent.
     */
    shift_t?: Vector;
    /**
     * Mandatory if `opacity` or `tint` is defined.
     */
    timestamp?: MapTick;
    /**
     * `tint` and `tint_t` interpolate a color smoothly over time.
     */
    tint?: Color;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    tint_t?: Color;
}
interface SingleGraphicProcessionLayer {
    animation_driven_by_curve?: boolean;
    clip_with_hatches?: boolean;
    /**
     * Swaps the order of sprite shift and rotation.
     */
    compensated_pivot?: boolean;
    frames: SingleGraphicLayerProcessionBezierControlPoint[];
    graphic: ProcessionGraphic;
    is_passenger_only?: boolean;
    /**
     * Where the sprite is centered.
     */
    relative_to?: EffectRelativeTo;
    render_layer?: RenderLayer;
    rotates_with_pod?: boolean;
    secondary_draw_order?: int8;
    /**
     * Only applied when the `relative_to` is `pod`.
     */
    shift_rotates_with_pod?: boolean;
    type: 'single-graphic';
}
/**
 * Root style: `"slider"`
 */
interface SliderStyleSpecificationBase extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    button?: ButtonStyleSpecification;
    /**
     * Required on the root style.
     */
    draw_notches?: boolean;
    /**
     * Required on the root style.
     */
    empty_bar?: ElementImageSet;
    /**
     * Required on the root style.
     */
    empty_bar_disabled?: ElementImageSet;
    /**
     * Required on the root style.
     */
    full_bar?: ElementImageSet;
    /**
     * Required on the root style.
     */
    full_bar_disabled?: ElementImageSet;
    /**
     * Required on the root style.
     */
    high_button?: ButtonStyleSpecification;
    /**
     * Required on the root style.
     */
    notch?: ElementImageSet;
    type: string;
}
/**
 * Definition of the smoke of an entity.
 */
interface SmokeSource {
    deviation?: Vector;
    east_position?: Vector;
    /**
     * Number of smokes generated per entity animation cycle (or per tick for some entities). Can't be negative or infinite.
     */
    frequency: float;
    has_8_directions?: boolean;
    height?: float;
    height_deviation?: float;
    name: TrivialSmokeID;
    /**
     * Only loaded if `has_8_directions` is `true`.
     */
    north_east_position?: Vector;
    north_position?: Vector;
    /**
     * Only loaded if `has_8_directions` is `true`.
     */
    north_west_position?: Vector;
    /**
     * Offsets animation cycle, to move at which points of the cycle the smoke gets emitted.
     */
    offset?: float;
    /**
     * Positional offset of smoke source relative to owner entity position. The vector is rotated by orientation of the entity.
     *
     * If any of `north_position`, `north_east_position`, `east_position`, `south_east_position`, `south_position`, `south_west_position`, `west_position`, `north_west_position` is defined, `position` is used only as default value for directional positions. Orientation of the owner entity will be rounded to 4 or 8 directions and one of the directional positions will be used as the offset instead of `position`.
     */
    position?: Vector;
    /**
     * Only loaded if `has_8_directions` is `true`.
     */
    south_east_position?: Vector;
    south_position?: Vector;
    /**
     * Only loaded if `has_8_directions` is `true`.
     */
    south_west_position?: Vector;
    starting_frame?: uint16;
    starting_frame_deviation?: uint16;
    starting_vertical_speed?: float;
    starting_vertical_speed_deviation?: float;
    /**
     * A value between `0` and `1`.
     */
    vertical_speed_slowdown?: float;
    west_position?: Vector;
}
/**
 * @example ```
{
  filename = "__base__/sound/ambient/world-ambience-3.ogg",
  volume = 1.2
}
```
 */
type Sound = {
    advanced_volume_control?: AdvancedVolumeControl;
    aggregation?: AggregationSpecification;
    allow_random_repeat?: boolean;
    /**
     * Modifies how far a sound can be heard. Cannot be less than zero.
     */
    audible_distance_modifier?: double;
    category?: SoundType;
    /**
     * Supported sound file formats are `.ogg` (Vorbis and Opus) and `.wav`.
     *
     * Only loaded, and mandatory if `variations` is not defined.
     */
    filename?: FileName;
    game_controller_vibration_data?: GameControllerVibrationData;
    /**
     * Must be `>= min_speed`.
     *
     * Only loaded if `variations` is not defined. Only loaded, and mandatory if `min_speed` is defined.
     */
    max_speed?: float;
    /**
     * Only loaded if `variations` is not defined.
     *
     * Only loaded if `min_volume` is defined.
     *
     * Must be `>= min_volume`.
     */
    max_volume?: float;
    /**
     * Must be `>= 1 / 64`.
     *
     * Only loaded if both `variations` and `speed` are not defined.
     */
    min_speed?: float;
    /**
     * Only loaded if `variations` and `volume` are not defined.
     *
     * Must be `>= 0`.
     */
    min_volume?: float;
    /**
     * Only loaded if `variations` is not defined.
     */
    modifiers?: SoundModifier | SoundModifier[];
    /**
     * Only loaded if `variations` is not defined.
     */
    preload?: boolean;
    /**
     * Sounds with higher priority will replace a sound with lower priority if the maximum sounds limit is reached.
     *
     * 0 is the highest priority, 255 is the lowest priority.
     */
    priority?: uint8;
    /**
     * Speed must be `>= 1 / 64`. This sets both min and max speeds.
     *
     * Only loaded if `variations` is not defined.
     */
    speed?: float;
    speed_smoothing_window_size?: uint32;
    variations?: SoundDefinition | SoundDefinition[];
    /**
     * Only loaded if `variations` is not defined.
     *
     * This sets both min and max volumes.
     *
     * Must be `>= 0`.
     */
    volume?: float;
} | SoundDefinition | SoundDefinition[];
interface SoundAccent {
    frame?: uint16;
    /**
     * The `sound` is played when the entity has one the specified direction.
     */
    play_for_directions?: defines.direction[];
    /**
     * Play the `sound` for a working visualisation of a given {@link WorkingVisualisation::name | prototype:WorkingVisualisation::name}.
     *
     * The name cannot be empty.
     */
    play_for_working_visualisation?: string;
    sound?: Sound;
}
type SoundDefinition = {
    /**
     * Supported sound file formats are `.ogg` (Vorbis and Opus) and `.wav`.
     */
    filename: FileName;
    /**
     * Only loaded, and mandatory, if `min_speed` is defined.
     *
     * Must be `>= min_speed`.
     */
    max_speed?: float;
    /**
     * Only loaded if `min_volume` is defined.
     *
     * Must be `>= min_volume`.
     */
    max_volume?: float;
    /**
     * Only loaded if `speed` is not defined.
     *
     * Must be `>= 1 / 64`.
     */
    min_speed?: float;
    /**
     * Only loaded if `volume` is not defined.
     *
     * Must be `>= 0`.
     */
    min_volume?: float;
    modifiers?: SoundModifier | SoundModifier[];
    preload?: boolean;
    /**
     * Speed must be `>= 1 / 64`. This sets both min and max speeds.
     */
    speed?: float;
    /**
     * This sets both min and max volumes.
     *
     * Must be `>= 0`.
     */
    volume?: float;
} | FileName;
interface SoundModifier {
    type: SoundModifierType;
    volume_multiplier: float;
}
type SoundModifierType = 'game' | 'main-menu' | 'tips-and-tricks' | 'driving' | 'elevation' | 'space-platform' | 'tall-entities-hidden';
/**
 * This defines which slider in the sound settings affects the volume of this sound. Furthermore, some sound types are mixed differently than others, e.g. zoom level effects are applied.
 */
type SoundType = 'game-effect' | 'gui-effect' | 'ambient' | 'environment' | 'walking' | 'alert' | 'wind' | 'world-ambient' | 'weapon' | 'explosion' | 'enemy';
type SpaceConnectionAsteroidSpawnDefinition = {
    /**
     * The type this is loaded as depends on `type`.
     */
    asteroid: EntityID | AsteroidChunkID;
    spawn_points: SpaceConnectionAsteroidSpawnPoint[];
    type?: 'entity' | 'asteroid-chunk';
} | [
    EntityID,
    SpaceConnectionAsteroidSpawnPoint[]
];
interface SpaceConnectionAsteroidSpawnPoint extends AsteroidSpawnPoint {
    distance: double;
}
/**
 * The name of a {@link SpaceConnectionPrototype | prototype:SpaceConnectionPrototype}.
 * @example ```
"nauvis-vulcanus"
```
 * @example ```
"fulgora-aquilo"
```
 */
type SpaceConnectionID = string;
interface SpaceDustEffectProperties {
    animation_speed?: float;
    asteroid_normal_texture: EffectTexture;
    asteroid_texture: EffectTexture;
    noise_texture: EffectTexture;
}
interface SpaceLocationAsteroidSpawnDefinition extends AsteroidSpawnPoint {
    /**
     * The type this is loaded as depends on `type`.
     */
    asteroid: EntityID | AsteroidChunkID;
    type?: 'entity' | 'asteroid-chunk';
}
/**
 * The name of a {@link SpaceLocationPrototype | prototype:SpaceLocationPrototype}.
 * @example ```
"shattered-planet"
```
 * @example ```
"solar-system-edge"
```
 */
type SpaceLocationID = string;
interface SpacePlatformTileDefinition {
    position: TilePosition;
    tile: TileID;
}
interface SpacePlatformsModifier extends BoolModifier {
    type: 'unlock-space-platforms';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * Nebulae are rendered only behind tiles with the effect, but stars are rendered behind entire terrain. For that reason using two or more tile types with different space effect on one surface is not supported. The game will allow this to happen, but rendering will chose one star configuration for entire screen.
 *
 * Zoom is recalculated using formula `max(1/1024, pow(max(0, zoom * base_factor + base_offset), exponent) * factor + offset)`.
 */
interface SpaceTileEffectParameters {
    nebula_brightness?: float;
    nebula_saturation?: float;
    nebula_scale?: float;
    scroll_factor?: float;
    star_brightness?: float;
    star_density?: float;
    star_parallax?: float;
    star_saturations?: float;
    star_scale?: float;
    star_shape?: float;
    zoom_base_factor?: float;
    zoom_base_offset?: float;
    zoom_exponent?: float;
    zoom_factor?: float;
    zoom_offset?: float;
}
interface SpacingItem {
    /**
     * The index of the row or column after which to insert `spacing`.
     */
    index: uint32;
    /**
     * The spacing in scaled pixels between columns `column` and `column + 1`.
     */
    spacing: int32;
}
/**
 * The definition of a evolution and probability weights for a {@link spawnable unit | prototype:UnitSpawnDefinition} for a {@link EnemySpawnerPrototype | prototype:EnemySpawnerPrototype}.
 *
 * It can be specified as a table with named or numbered keys, but not a mix of both. If this is specified as a table with numbered keys then the first value is the evolution factor and the second is the spawn weight.
 */
type SpawnPoint = {
    evolution_factor: double;
    /**
     * Must be `>= 0`.
     */
    spawn_weight: double;
} | [
    double,
    double
];
/**
 * Root style: `"speech_bubble"`
 */
interface SpeechBubbleStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    arrow_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    arrow_indent?: double;
    /**
     * Required on the root style.
     */
    close_color?: Color;
    /**
     * Required on the root style.
     */
    frame_style?: FrameStyleSpecification;
    /**
     * Required on the root style.
     */
    label_style?: LabelStyleSpecification;
    /**
     * Required on the root style.
     */
    pass_through_mouse?: boolean;
    type: 'speech_bubble_style';
}
interface SpentFluidSpecification {
    amount?: double;
    name: FluidID;
    temperature?: float;
}
/**
 * Used by {@link SpiderVehiclePrototype | prototype:SpiderVehiclePrototype}.
 */
interface SpiderEngineSpecification {
    legs: SpiderLegSpecification | SpiderLegSpecification[];
    /**
     * The amount of overlap allowed between spider leg walking groups. Valid values are between 0.0 and 1.0. Default is 0.0 (no overlap); all legs in the current walking group must complete their step before the next walking group is allowed to move. 0.5 means the next walking group is allowed to start when the time remaining in the current walking group's step is about half of the time that the next group's step is predicted to take.
     */
    walking_group_overlap?: float;
}
interface SpiderLegGraphicsSet {
    foot?: RotatedSprite;
    foot_shadow?: RotatedSprite;
    joint?: RotatedSprite;
    joint_render_layer?: RenderLayer;
    joint_shadow?: RotatedSprite;
    joint_turn_offset?: float;
    lower_part?: SpiderLegPart;
    lower_part_shadow?: SpiderLegPart;
    lower_part_water_reflection?: SpiderLegPart;
    upper_part?: SpiderLegPart;
    upper_part_shadow?: SpiderLegPart;
    upper_part_water_reflection?: SpiderLegPart;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface SpiderLegPart {
    bottom_end?: RotatedSprite;
    bottom_end_length?: float;
    /**
     * The number of tiles in screen space to shift the bottom end of the leg part AWAY from the bottom joint.
     */
    bottom_end_offset?: float;
    middle?: RotatedSprite;
    middle_offset_from_bottom?: float;
    middle_offset_from_top?: float;
    /**
     * The sprite layer in which to draw this leg part.
     */
    render_layer?: RenderLayer;
    top_end?: RotatedSprite;
    top_end_length?: float;
    /**
     * The number of tiles in screen space to shift the top end of the leg part AWAY from the top joint.
     */
    top_end_offset?: float;
}
/**
 * Used by {@link SpiderEngineSpecification | prototype:SpiderEngineSpecification} for {@link SpiderVehiclePrototype | prototype:SpiderVehiclePrototype}.
 */
interface SpiderLegSpecification {
    /**
     * The unprojected offset from the center of the spider's non-elevated torso to the position where the leg touches the ground when the spider is facing due north.
     *
     * This value rotates with the spider's orientation, which is rounded to match either the spider torso's {@link SpiderTorsoGraphicsSet::base_animation | prototype:SpiderTorsoGraphicsSet::base_animation} directions or if not base sprite is defined, its {@link SpiderTorsoGraphicsSet::animation | prototype:SpiderTorsoGraphicsSet::animation} directions if defined.
     */
    ground_position: Vector;
    /**
     * Name of a {@link SpiderLegPrototype | prototype:SpiderLegPrototype}.
     */
    leg: EntityID;
    /**
     * Triggers to activate whenever the leg hits the ground, even if the owning spider is actively attacking an entity. For triggers, the source is the leg entity and the target is the leg's current position. Certain effects may not raise as desired, e.g. `"push-back"` does nothing.
     */
    leg_hit_the_ground_trigger?: TriggerEffect;
    /**
     * Triggers to activate whenever the leg hits the ground and the owning spider is actively attacking an entity. These effects will trigger after `leg_hit_the_ground_trigger` have triggered. For triggers, the source is the let entity and the target is the leg's current position. Certain effects may not raise as desired.
     */
    leg_hit_the_ground_when_attacking_trigger?: TriggerEffect;
    /**
     * Projected offset from the center of the spider's elevated torso to the point where the leg connects to the body of the spider when the spider is facing due north.
     *
     * This offset should already be projected, meaning that it should apply the camera's 45 degree overhead angle, same as the spider's torso sprites should. If this mount position rotates with the spider's torso and the torso sprite(s) apply projection, the mount position will automatically account for the camera projection when rotating. See {@link RotatedAnimation::apply_projection | prototype:RotatedAnimation::apply_projection}.
     *
     * If the spider's torso sprites do not apply projection, then this mount_position should not apply projection either.
     *
     * This value rotates with the spider's orientation, which is rounded to match either the spider torso's {@link SpiderTorsoGraphicsSet::base_animation | prototype:SpiderTorsoGraphicsSet::base_animation} directions or if not base sprite is defined, its {@link SpiderTorsoGraphicsSet::animation | prototype:SpiderTorsoGraphicsSet::animation} directions if defined.
     */
    mount_position: Vector;
    /**
     * The walking group this leg belongs to. Legs in the same walking group move or stay still at the same time, according to the engine that drives them. Walking groups must start at 1 and increment upward without skipping any numbers. If all legs are part of the same walking_group, they will all move simultaneously.
     */
    walking_group: uint8;
}
interface SpiderLegTriggerEffect {
    effect: TriggerEffect;
    /**
     * A number between 0 and 1 (inclusive) representing the distance from the upper end of the leg (0) to the lower end of the leg (1) where the effects will be triggered. For the upper leg, position 0 represents the point that the leg connects to the entity's hip and position 1 represents the knee. For the lower leg, position 0 represents the knee and position 1 represents the foot.
     */
    position: float;
}
interface SpiderTorsoGraphicsSet {
    animation?: RotatedAnimation;
    base_animation?: RotatedAnimation;
    base_render_layer?: RenderLayer;
    render_layer?: RenderLayer;
    /**
     * If no sprite flags are defined, then this animation is loaded and treated as a shadow by default.
     */
    shadow_animation?: RotatedAnimation;
    /**
     * If no sprite flags are defined, then this animation is loaded and treated as a shadow by default.
     */
    shadow_base_animation?: RotatedAnimation;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
/**
 * Used to specify the graphics for {@link SpiderVehiclePrototype | prototype:SpiderVehiclePrototype}.
 */
interface SpiderVehicleGraphicsSet extends SpiderTorsoGraphicsSet {
    autopilot_destination_on_map_visualisation?: Animation;
    autopilot_destination_queue_on_map_visualisation?: Animation;
    autopilot_destination_queue_visualisation?: Animation;
    autopilot_destination_visualisation?: Animation;
    autopilot_destination_visualisation_render_layer?: RenderLayer;
    autopilot_path_visualisation_line_width?: float;
    autopilot_path_visualisation_on_map_line_width?: float;
    /**
     * The default mask color for the spider vehicle. Defaults to orange.
     */
    default_color?: float;
    /**
     * Placed in multiple positions, as determined by `light_positions`.
     */
    eye_light?: LightDefinition;
    light?: LightDefinition;
    /**
     * Defines where each `eye_light` is placed. One array per eye and each of those arrays should contain one position per body direction.
     */
    light_positions?: Vector[][];
}
interface SpoilToTriggerResult {
    /**
     * Must be positive (larger than 0).
     */
    items_per_trigger: ItemCountType;
    trigger: Trigger;
}
/**
 * Specifies one picture that can be used in the game.
 *
 * When there is more than one sprite or {@link Animation | prototype:Animation} frame with the same source file and dimensions/position in the game, they all share the same memory.
 * @example ```
-- simple sprite
picture_set_enemy =
{
  filename = "__base__/graphics/entity/land-mine/land-mine-set-enemy.png",
  priority = "medium",
  width = 32,
  height = 32
}
```
 * @example ```
-- sprite with layers
picture =
{
  layers =
  {
    {
      filename = "__base__/graphics/entity/wooden-chest/wooden-chest.png",
      priority = "extra-high",
      width = 62,
      height = 72,
      shift = util.by_pixel(0.5, -2),
      scale = 0.5
    },
    {
      filename = "__base__/graphics/entity/wooden-chest/wooden-chest-shadow.png",
      priority = "extra-high",
      width = 104,
      height = 40,
      shift = util.by_pixel(10, 6.5),
      draw_as_shadow = true,
      scale = 0.5
    }
  }
}
```
 */
interface Sprite extends SpriteParameters {
    /**
     * Only loaded if `layers` is not defined.
     *
     * Number of slices this is sliced into when using the "optimized atlas packing" option. If you are a modder, you can just ignore this property. Example: If this is 4, the sprite will be sliced into a 4x4 grid.
     */
    dice?: SpriteSizeType;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Same as `dice` above, but this specifies only how many slices there are on the x axis.
     */
    dice_x?: SpriteSizeType;
    /**
     * Only loaded if `layers` is not defined.
     *
     * Same as `dice` above, but this specifies only how many slices there are on the y axis.
     */
    dice_y?: SpriteSizeType;
    /**
     * Only loaded, and mandatory if `layers` is not defined.
     *
     * The path to the sprite file to use.
     */
    filename?: FileName;
    /**
     * If this property is present, all Sprite definitions have to be placed as entries in the array, and they will all be loaded from there. `layers` may not be an empty table. Each definition in the array may also have the `layers` property.
     *
     * If this property is present, all other properties, including those inherited from SpriteParameters, are ignored.
     */
    layers?: Sprite[];
}
/**
 * A map of sprites for all 16 directions of the entity.
 */
interface Sprite16Way {
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    east_north_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    east_south_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_north_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_north_west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_west?: Sprite;
    /**
     * Only loaded if `sheets` is not defined.
     */
    sheet?: SpriteNWaySheet;
    sheets?: SpriteNWaySheet[];
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_south_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_south_west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    west_north_west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    west_south_west?: Sprite;
}
/**
 * Sprites for the 4 major directions of the entity. If this is loaded as a single Sprite, it applies to all directions.
 *
 * This struct is either loaded as `sheets` or `sheet` or a map of one sprite per direction. For per direction sprites, the sprites are loaded via `north`, `east`, `south` and `west`.
 * @example ```
-- separate sprites per direction
{
  north =
  {
    filename = "__base__/graphics/entity/assembling-machine-3/assembling-machine-3-pipe-N.png",
    priority = "extra-high",
    width = 71,
    height = 38,
    shift = util.by_pixel(2.25, 13.5),
    scale = 0.5
  },
  east =
  {
    filename = "__base__/graphics/entity/assembling-machine-3/assembling-machine-3-pipe-E.png",
    priority = "extra-high",
    width = 42,
    height = 76,
    shift = util.by_pixel(-24.5, 1),
    scale = 0.5
  },
  south =
  {
    filename = "__base__/graphics/entity/assembling-machine-3/assembling-machine-3-pipe-S.png",
    priority = "extra-high",
    width = 88,
    height = 61,
    shift = util.by_pixel(0, -31.25),
    scale = 0.5
  },
  west =
  {
    filename = "__base__/graphics/entity/assembling-machine-3/assembling-machine-3-pipe-W.png",
    priority = "extra-high",
    width = 39,
    height = 73,
    shift = util.by_pixel(25.75, 1.25),
    scale = 0.5
  }
}
```
 */
type Sprite4Way = {
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     *
     * Only loaded if `north` is defined.
     */
    east?: Sprite;
    /**
     * Only loaded if both `sheets` and `sheet` are not defined.
     */
    north?: Sprite;
    /**
     * Only loaded if `sheets` is not defined.
     */
    sheet?: SpriteNWaySheet;
    sheets?: SpriteNWaySheet[];
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     *
     * Only loaded if `north` is defined.
     */
    south?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     *
     * Only loaded if `north` is defined.
     */
    west?: Sprite;
} | Sprite;
/**
 * A map of sprites for 8 directions of the entity.
 */
interface Sprite8Way {
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    north_west?: Sprite;
    /**
     * Only loaded if `sheets` is not defined.
     */
    sheet?: SpriteNWaySheet;
    sheets?: SpriteNWaySheet[];
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_east?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    south_west?: Sprite;
    /**
     * Only loaded, and mandatory if both `sheets` and `sheet` are not defined.
     */
    west?: Sprite;
}
/**
 * An array containing the following values.
 * @example ```
flags = { "linear-minification", "linear-magnification" }
```
 */
type SpriteFlags = (/**
 * The sprite won't be automatically cropped.
 */
'no-crop' | 'not-compressed' | 'always-compressed' | 'mipmap' | 'linear-minification' | 'linear-magnification' | 'linear-mip-level' | 'alpha-mask' | 'no-scale' | /**
 * This flag will internally set these flags: `"group=none"`
 */
'mask' | /**
 * This flag will internally set these flags: `"no-crop"`, `"no-scale"`, `"mipmap"`, `"linear-minification"`, `"linear-magnification"`, `"linear-mip-level"`, `"not-compressed"`, `"group=icon"`
 */
'icon' | /**
 * This flag will internally set these flags: `"no-crop"`, `"no-scale"`, `"mipmap"`, `"linear-minification"`, `"linear-magnification"`, `"linear-mip-level"`, `"not-compressed"`, `"group=gui"`
 */
'gui' | /**
 * This flag will internally set these flags: `"no-crop"`, `"no-scale"`, `"mipmap"`, `"linear-minification"`, `"linear-magnification"`, `"not-compressed"`, `"group=icon"`
 */
'gui-icon' | /**
 * This flag will internally set these flags: `"mipmap"`, `"linear-mip-level"`, `"linear-minification"`, `"linear-magnification"`, `"group=none"`
 */
'light' | /**
 * This flag will internally set these flags: `"mipmap"`, `"linear-mip-level"`, `"linear-minification"`, `"no-crop"`, `"group=terrain"`
 */
'terrain' | /**
 * This flag will internally set these flags: `"mipmap"`, `"linear-mip-level"`, `"linear-minification"`, `"no-crop"`, `"terrain-effect-map"` (internal group flag)
 */
'terrain-effect-map' | /**
 * This flag will internally set these flags: `"mipmap"`, `"linear-mip-level"`, `"linear-minification"`, `"terrain-effect-map"` (internal group flag)
 */
'reflection-effect-map' | 'shadow' | /**
 * This flag will internally set these flags: `"mipmap"`, `"linear-minification"`, `"linear-magnification"`, `"group=smoke"`
 */
'smoke' | /**
 * This flag will internally set these flags: `"group=decal"`
 */
'decal' | 'low-object' | 'corpse-decay' | 'trilinear-filtering' | /**
 * This flag will internally set these flags: `"linear-minification"`, `"linear-magnification"`, `"group=procession-cover"`
 */
'procession-cover' | /**
 * This flag will internally limit colors to only RG and set these flags: `"no-crop"`, `"not-compressed"`
 */
'normal-map' | 'group=none' | 'group=terrain' | 'group=shadow' | 'group=smoke' | 'group=decal' | 'group=low-object' | 'group=gui' | 'group=icon' | 'group=icon-background' | 'group=procession' | 'group=procession-cover' | 'group=effect-texture')[];
/**
 * @example ```
sheet =
{
  filename = "__base__/graphics/entity/burner-inserter/burner-inserter-platform.png",
  priority = "extra-high",
  width = 105,
  height = 79,
  shift = util.by_pixel(1.5, 7.5-1),
  scale = 0.5
}
```
 */
interface SpriteNWaySheet extends SpriteParameters {
    /**
     * Specifies for how many directions each frame is used. Silently forced to always be at least `1`.
     */
    frame_repeat?: uint32;
    /**
     * Specifies how many of the directions of the SpriteNWay are filled up with this sheet.
     */
    frames?: uint32;
    /**
     * Unused.
     */
    generate_sdf?: boolean;
}
interface SpriteParameters extends SpriteSource {
    apply_runtime_tint?: boolean;
    apply_special_effect?: boolean;
    blend_mode?: BlendMode;
    /**
     * Only one of `draw_as_shadow`, `draw_as_glow` and `draw_as_light` can be true. This takes precedence over `draw_as_light`.
     *
     * Draws first as a normal sprite, then again as a light layer. See {@link https://forums.factorio.com/91682 | https://forums.factorio.com/91682}.
     */
    draw_as_glow?: boolean;
    /**
     * Only one of `draw_as_shadow`, `draw_as_glow` and `draw_as_light` can be true.
     */
    draw_as_light?: boolean;
    /**
     * Only one of `draw_as_shadow`, `draw_as_glow` and `draw_as_light` can be true. This takes precedence over `draw_as_glow` and `draw_as_light`.
     */
    draw_as_shadow?: boolean;
    flags?: SpriteFlags;
    /**
     * This property is only used by sprites used in {@link UtilitySprites | prototype:UtilitySprites} that have the `"icon"` flag set.
     *
     * If this is set to `true`, the game will generate an icon shadow (using signed distance fields) for the sprite.
     */
    generate_sdf?: boolean;
    invert_colors?: boolean;
    /**
     * Only loaded if this is an icon, that is it has the flag `"group=icon"` or `"group=gui"`. Will be clamped to range `[0, 5]`.
     */
    mipmap_count?: uint8;
    /**
     * Loaded only if `draw_as_shadow`, `draw_as_glow` and `draw_as_light` are `false`, and only by sprites used by tile renderer (decals and underwater patches). The purpose of setting this to `false` is to preserve water mask from sprites that are supposed to be drawn under the water.
     */
    occludes_light?: boolean;
    priority?: SpritePriority;
    /**
     * Whether to rotate the `shift` alongside the sprite's rotation. This only applies to sprites which are procedurally rotated by the game engine (like projectiles, wires, inserter hands, etc).
     */
    rotate_shift?: boolean;
    /**
     * Values other than `1` specify the scale of the sprite on default zoom. A scale of `2` means that the picture will be two times bigger on screen (and thus more pixelated).
     */
    scale?: double;
    /**
     * The shift in tiles. `util.by_pixel()` can be used to divide the shift by 32 which is the usual pixel height/width of 1 tile in normal resolution. Note that 32 pixel tile height/width is not enforced anywhere - any other tile height or width is also possible.
     */
    shift?: Vector;
    /**
     * Provides hint to sprite atlas system, so it can try to put sprites that are intended to be used at the same locations to the same sprite atlas.
     */
    surface?: SpriteUsageSurfaceHint;
    tint?: Color;
    tint_as_overlay?: boolean;
    /**
     * Provides hint to sprite atlas system, so it can pack sprites that are related to each other to the same sprite atlas.
     */
    usage?: SpriteUsageHint;
}
/**
 * This sets the caching priority of a sprite, influencing whether it is kept in VRAM or streamed from disk in VRAM-limited situations. See {@link here | https://forums.factorio.com/viewtopic.php?p=437380#p437380} and {@link here | https://www.factorio.com/blog/post/fff-264} for context.
 */
type SpritePriority = 'extra-high-no-scale' | 'extra-high' | 'high' | 'medium' | 'low' | 'very-low' | 'no-atlas';
interface SpriteSheet extends SpriteParameters {
    /**
     * Number of slices this is sliced into when using the "optimized atlas packing" option. If you are a modder, you can just ignore this property. Example: If this is 4, the sprite will be sliced into a 4x4 grid.
     */
    dice?: SpriteSizeType;
    /**
     * Same as `dice` above, but this specifies only how many slices there are on the x axis.
     */
    dice_x?: SpriteSizeType;
    /**
     * Same as `dice` above, but this specifies only how many slices there are on the y axis.
     */
    dice_y?: SpriteSizeType;
    /**
     * Only loaded, and mandatory if `layers` and `filenames` are not defined.
     *
     * The path to the sprite file to use.
     */
    filename?: FileName;
    filenames?: FileName[];
    /**
     * If this property is present, all SpriteSheet definitions have to be placed as entries in the array, and they will all be loaded from there. `layers` may not be an empty table. Each definition in the array may also have the `layers` property.
     *
     * If this property is present, all other properties, including those inherited from SpriteParameters, are ignored.
     */
    layers?: SpriteSheet[];
    line_length?: uint32;
    /**
     * Mandatory if `filenames` is defined.
     */
    lines_per_file?: uint32;
    repeat_count?: uint32;
    variation_count?: uint32;
}
type SpriteSizeType = int16;
interface SpriteSource {
    /**
     * If `true`, the sprite may be downsampled to half its size on load even when 'Sprite quality' graphics setting is set to 'High'. Whether downsampling happens depends on detected hardware and other graphics settings.
     */
    allow_forced_downscale?: boolean;
    /**
     * All textures have 4 channels by default. This property can be used for no-atlas textures to force their format to R, RG, RGB or RGBA with 8 bytes for each channel and save VRAM space. Compression setting is based on player config.
     *
     * We use BC4 compression for R, BC5 for RG, BC1 for RGB, and DXT5_BC3 for RGBA, see "{@link S3 Texture Compression | https://en.wikipedia.org/wiki/S3_Texture_Compression}" to read more about compression ratios.
     */
    color_channels?: 1 | 2 | 3 | 4;
    /**
     * The path to the sprite file to use.
     * This property is required, but marked as optional due to typescript inheritance limitations
     */
    filename?: FileName;
    /**
     * Mandatory if `size` is not defined.
     *
     * Height of the sprite in pixels, from 0-4096.
     */
    height?: SpriteSizeType;
    /**
     * Minimal mode is entered when mod loading fails. You are in it when you see the gray box after (part of) the loading screen that tells you a mod error. Modders can ignore this property.
     */
    load_in_minimal_mode?: boolean;
    /**
     * Loaded only when `x` and `y` are both `0`. The first member of the tuple is `x` and the second is `y`.
     */
    position?: [
        SpriteSizeType,
        SpriteSizeType
    ];
    /**
     * Whether alpha should be pre-multiplied.
     */
    premul_alpha?: boolean;
    /**
     * The width and height of the sprite. If this is a tuple, the first member of the tuple is the width and the second is the height. Otherwise the size is both width and height. Width and height may only be in the range of 0-4096.
     */
    size?: SpriteSizeType | [
        SpriteSizeType,
        SpriteSizeType
    ];
    /**
     * Mandatory if `size` is not defined.
     *
     * Width of the sprite in pixels, from 0-4096.
     */
    width?: SpriteSizeType;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    y?: SpriteSizeType;
}
/**
 * Provides hint to sprite atlas system, so it can pack sprites that are related to each other to the same sprite atlas.
 */
type SpriteUsageHint = 'any' | 'mining' | 'tile-artifical' | 'corpse-decay' | 'enemy' | 'player' | 'train' | 'vehicle' | 'explosion' | 'rail' | 'elevated-rail' | 'air' | 'remnant' | 'decorative';
/**
 * Provides hint to sprite atlas system, so it can try to put sprites that are intended to be used at the same locations to the same sprite atlas.
 */
type SpriteUsageSurfaceHint = 'any' | 'nauvis' | 'vulcanus' | 'gleba' | 'fulgora' | 'aquilo' | 'space';
/**
 * @example ```
-- array of sprites
pictures =
{
  {size = 64, filename = "__base__/graphics/icons/coal.png", scale = 0.5, mipmap_count = 4},
  {size = 64, filename = "__base__/graphics/icons/coal-1.png", scale = 0.5, mipmap_count = 4},
  {size = 64, filename = "__base__/graphics/icons/coal-2.png", scale = 0.5, mipmap_count = 4},
  {size = 64, filename = "__base__/graphics/icons/coal-3.png", scale = 0.5, mipmap_count = 4}
}
```
 * @example ```
-- sprite sheet using "sheet"
connection_patches_connected =
{
  sheet =
  {
    filename = "__base__/graphics/entity/nuclear-reactor/reactor-connect-patches.png",
    width = 64,
    height = 64,
    variation_count = 12,
    scale = 0.5
  }
}
```
 */
type SpriteVariations = {
    sheet: SpriteSheet;
} | SpriteSheet | Sprite[];
interface StackTransferTipTrigger extends CountBasedTipTrigger {
    transfer?: 'stack' | 'inventory' | 'whole-inventory';
    type: 'stack-transfer';
}
interface StateSteeringSettings {
    /**
     * Not including the radius of the unit.
     */
    radius?: double;
    separation_factor?: double;
    separation_force?: double;
}
interface StatelessVisualisation {
    acceleration_x?: float;
    acceleration_y?: float;
    acceleration_z?: float;
    adjust_animation_speed_by_base_scale?: boolean;
    affected_by_wind?: boolean;
    /**
     * One of `nested_visualisations`, `animation` and `light` needs to be defined.
     */
    animation?: AnimationVariations;
    begin_scale?: float;
    can_lay_on_the_ground?: boolean;
    count?: uint16;
    end_scale?: float;
    fade_in_progress_duration?: float;
    fade_out_progress_duration?: float;
    /**
     * One of `nested_visualisations`, `animation` and `light` needs to be defined.
     */
    light?: LightDefinition;
    /**
     * Only loaded if `count` is not defined.
     */
    max_count?: uint16;
    /**
     * Only loaded if `count` is not defined.
     */
    min_count?: uint16;
    /**
     * Silently clamped to be between 0 and 1.
     */
    movement_slowdown_factor_x?: float;
    /**
     * Silently clamped to be between 0 and 1.
     */
    movement_slowdown_factor_y?: float;
    /**
     * Silently clamped to be between 0 and 1.
     */
    movement_slowdown_factor_z?: float;
    /**
     * One of `nested_visualisations`, `animation` and `light` needs to be defined.
     */
    nested_visualisations?: StatelessVisualisation | StatelessVisualisation[];
    offset_x?: RangedValue;
    offset_y?: RangedValue;
    offset_z?: RangedValue;
    particle_tick_offset?: float;
    period?: uint16;
    /**
     * Array may be at most 32 elements.
     */
    positions?: Vector[];
    /**
     * Silently clamped to be between 0 and 1.
     */
    probability?: float;
    render_layer?: RenderLayer;
    scale?: RangedValue;
    /**
     * Shadow variation count must be equal to animation variation count.
     *
     * Only loaded if `animation` is defined.
     */
    shadow?: AnimationVariations;
    speed_x?: RangedValue;
    speed_y?: RangedValue;
    speed_z?: RangedValue;
    spread_progress_duration?: float;
}
interface StatusColors {
    disabled?: Color;
    full_output?: Color;
    idle?: Color;
    insufficient_input?: Color;
    low_power?: Color;
    no_minable_resources?: Color;
    no_power?: Color;
    working?: Color;
}
interface SteeringSettings {
    /**
     * Used only for special "to look good" purposes (like in trailer).
     */
    force_unit_fuzzy_goto_behavior?: boolean;
    move?: StateSteeringSettings;
    stay?: StateSteeringSettings;
}
interface StorageTankPictures {
    flow_sprite?: Sprite;
    fluid_background?: Sprite;
    frozen_patch?: Sprite4Way;
    gas_flow?: Animation;
    picture?: Sprite4Way;
    window_background?: Sprite;
}
interface StreamAttackParameters extends BaseAttackParameters {
    fluid_consumption?: FluidAmount;
    /**
     * Controls which fluids can fuel this stream attack and their potential damage bonuses.
     */
    fluids?: StreamFluidProperties[];
    gun_barrel_length?: float;
    gun_center_shift?: Vector | GunShift4Way;
    projectile_creation_parameters?: CircularProjectileCreationSpecification;
    type: 'stream';
}
interface StreamFluidProperties {
    damage_modifier?: double;
    type: FluidID;
}
interface StreamTriggerDelivery extends TriggerDeliveryItem {
    source_offset?: Vector;
    /**
     * Name of a {@link FluidStreamPrototype | prototype:FluidStreamPrototype}.
     */
    stream: EntityID;
    type: 'stream';
}
/**
 * Sets whether a GUI element can be stretched or squashed.
 */
type StretchRule = /**
 * Stretching/squashing is enabled.
 */
'on' | /**
 * Stretching/squashing is disabled even when the container contains stretchable/squashable elements.
 */
'off' | /**
 * Stretching/squashing depends on the contents of the layout, for example a flow with stretchable element gets stretchable.
 */
'auto' | /**
 * Used only for stretchable (not squashable) properties on scroll panes, labels, check boxes and radio buttons. The element this is set on expands its size to maximum and is stretched at the same time. This means the element takes up its maximum size even before its contents require it.
 */
'stretch_and_expand';
/**
 * Used as an alternative way to specify animations.
 */
interface Stripe {
    filename: FileName;
    /**
     * Mandatory when Stripe is used in {@link Animation | prototype:Animation}.
     *
     * Optional when it is used in {@link RotatedAnimation | prototype:RotatedAnimation}, where it defaults to {@link RotatedAnimation::direction_count | prototype:RotatedAnimation::direction_count}.
     */
    height_in_frames: uint32;
    width_in_frames: uint32;
    x?: uint32;
    y?: uint32;
}
/**
 * Loaded as one of the {@link BaseStyleSpecification | prototype:BaseStyleSpecification} extensions, based on the value of the `type` key.
 */
type StyleSpecification = /**
 * Loaded when the `type` is `"activity_bar_style"`.
 */
ActivityBarStyleSpecification | /**
 * Loaded when the `type` is `"button_style"`.
 */
ButtonStyleSpecification | /**
 * Loaded when the `type` is `"camera_style"`.
 */
CameraStyleSpecification | /**
 * Loaded when the `type` is `"checkbox_style"`.
 */
CheckBoxStyleSpecification | /**
 * Loaded when the `type` is `"dropdown_style"`.
 */
DropDownStyleSpecification | /**
 * Loaded when the `type` is `"flow_style"`.
 */
FlowStyleSpecification | /**
 * Loaded when the `type` is `"frame_style"`.
 */
FrameStyleSpecification | /**
 * Loaded when the `type` is `"graph_style"`.
 */
GraphStyleSpecification | /**
 * Loaded when the `type` is `"horizontal_flow_style"`.
 */
HorizontalFlowStyleSpecification | /**
 * Loaded when the `type` is `"line_style"`.
 */
LineStyleSpecification | /**
 * Loaded when the `type` is `"image_style"`.
 */
ImageStyleSpecification | /**
 * Loaded when the `type` is `"label_style"`.
 */
LabelStyleSpecification | /**
 * Loaded when the `type` is `"list_box_style"`.
 */
ListBoxStyleSpecification | /**
 * Loaded when the `type` is `"progressbar_style"`.
 */
ProgressBarStyleSpecification | /**
 * Loaded when the `type` is `"radiobutton_style"`.
 */
RadioButtonStyleSpecification | /**
 * Loaded when the `type` is `"horizontal_scrollbar_style"`.
 */
HorizontalScrollBarStyleSpecification | /**
 * Loaded when the `type` is `"vertical_scrollbar_style"`.
 */
VerticalScrollBarStyleSpecification | /**
 * Loaded when the `type` is `"scroll_pane_style"`.
 */
ScrollPaneStyleSpecification | /**
 * Loaded when the `type` is `"slider_style"`.
 */
SliderStyleSpecification | /**
 * Loaded when the `type` is `"switch_style"`.
 */
SwitchStyleSpecification | /**
 * Loaded when the `type` is `"table_style"`.
 */
TableStyleSpecification | /**
 * Loaded when the `type` is `"tab_style"`.
 */
TabStyleSpecification | /**
 * Loaded when the `type` is `"textbox_style"`.
 */
TextBoxStyleSpecification | /**
 * Loaded when the `type` is `"vertical_flow_style"`.
 */
VerticalFlowStyleSpecification | /**
 * Loaded when the `type` is `"tabbed_pane_style"`.
 */
TabbedPaneStyleSpecification | /**
 * Loaded when the `type` is `"empty_widget_style"`.
 */
EmptyWidgetStyleSpecification | /**
 * Loaded when the `type` is `"minimap_style"`.
 */
MinimapStyleSpecification | /**
 * Loaded when the `type` is `"technology_slot_style"`.
 */
TechnologySlotStyleSpecification | /**
 * Loaded when the `type` is `"glow_style"`.
 */
GlowStyleSpecification | /**
 * Loaded when the `type` is `"speech_bubble_style"`.
 */
SpeechBubbleStyleSpecification | /**
 * Loaded when the `type` is `"double_slider_style"`.
 */
DoubleSliderStyleSpecification;
interface StyleWithClickableGraphicalSetSpecification extends BaseStyleSpecification {
    clicked_graphical_set?: ElementImageSet;
    default_graphical_set?: ElementImageSet;
    disabled_graphical_set?: ElementImageSet;
    game_controller_selected_hovered_graphical_set?: ElementImageSet;
    hovered_graphical_set?: ElementImageSet;
    left_click_sound?: Sound;
    selected_clicked_graphical_set?: ElementImageSet;
    selected_graphical_set?: ElementImageSet;
    selected_hovered_graphical_set?: ElementImageSet;
}
/**
 * Requires Space Age to use.
 */
interface SurfaceCondition {
    max?: double;
    min?: double;
    property: SurfacePropertyID;
}
/**
 * The name of a {@link SurfacePrototype | prototype:SurfacePrototype}.
 * @example ```
"space-platform"
```
 */
type SurfaceID = string;
/**
 * The name of a {@link SurfacePropertyPrototype | prototype:SurfacePropertyPrototype}.
 * @example ```
"solar-power"
```
 * @example ```
"magnetic-field"
```
 */
type SurfacePropertyID = string;
interface SurfaceRenderParameters {
    clouds?: CloudsEffectProperties;
    day_night_cycle_color_lookup?: DaytimeColorLookupTable;
    /**
     * When set to `true` and `clouds` property is not set, the legacy sprite clouds will be rendered on the surface.
     */
    draw_sprite_clouds?: boolean;
    fog?: FogEffectProperties;
    platform_backdrop?: PlatformBackdrop;
    shadow_opacity?: float;
    space_dust_background?: SpaceDustEffectProperties;
    space_dust_foreground?: SpaceDustEffectProperties;
    terrain_tint_effect?: GlobalTintEffectProperties;
}
/**
 * Root style: `"switch"`
 */
interface SwitchStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    active_label?: LabelStyleSpecification;
    /**
     * Required on the root style.
     */
    button?: ButtonStyleSpecification;
    /**
     * Required on the root style.
     */
    default_background?: Sprite;
    /**
     * Required on the root style.
     */
    disabled_background?: Sprite;
    /**
     * Required on the root style.
     */
    hover_background?: Sprite;
    /**
     * Required on the root style.
     */
    inactive_label?: LabelStyleSpecification;
    /**
     * Required on the root style.
     */
    left_button_position?: uint32;
    /**
     * Required on the root style.
     */
    middle_button_position?: uint32;
    /**
     * Required on the root style.
     */
    right_button_position?: uint32;
    type: 'switch_style';
}
/**
 * Root style: `"tab"`
 */
interface TabStyleSpecification extends StyleWithClickableGraphicalSetSpecification {
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    badge_font?: string;
    /**
     * Required on the root style.
     */
    badge_horizontal_spacing?: int16;
    /**
     * Required on the root style.
     */
    default_badge_font_color?: Color;
    /**
     * Required on the root style.
     */
    default_badge_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    default_font_color?: Color;
    /**
     * Required on the root style.
     */
    disabled_badge_font_color?: Color;
    /**
     * Required on the root style.
     */
    disabled_badge_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    disabled_font_color?: Color;
    draw_grayscale_picture?: boolean;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    hover_badge_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    increase_height_when_selected?: boolean;
    /**
     * Required on the root style.
     */
    left_edge_selected_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    override_graphics_on_edges?: boolean;
    /**
     * Required on the root style.
     */
    press_badge_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    right_edge_selected_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    selected_badge_font_color?: Color;
    /**
     * Required on the root style.
     */
    selected_badge_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    selected_font_color?: Color;
    type: 'tab_style';
}
/**
 * Root style: `"tabbed_pane"`
 */
interface TabbedPaneStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    tab_container?: TableStyleSpecification;
    /**
     * Required on the root style.
     */
    tab_content_frame?: FrameStyleSpecification;
    type: 'tabbed_pane_style';
    /**
     * Required on the root style.
     */
    vertical_spacing?: uint32;
}
/**
 * Root style: `"table"`
 */
interface TableStyleSpecification extends BaseStyleSpecification {
    apply_row_graphical_set_per_column?: boolean;
    background_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    border?: BorderImageSet;
    bottom_cell_padding?: int16;
    /**
     * Sets `top_cell_padding`, `right_cell_padding`, `bottom_cell_padding` and `left_cell_padding` to the same value.
     */
    cell_padding?: int16;
    clicked_graphical_set?: ElementImageSet;
    column_alignments?: ColumnAlignment[];
    column_graphical_set?: ElementImageSet;
    column_ordering_ascending_button_style?: ButtonStyleSpecification;
    column_ordering_descending_button_style?: ButtonStyleSpecification;
    column_widths?: ColumnWidthItem | ColumnWidth[];
    default_row_graphical_set?: ElementImageSet;
    even_row_graphical_set?: ElementImageSet;
    horizontal_line_color?: Color;
    /**
     * Required on the root style.
     */
    horizontal_spacing?: int32 | SpacingItem[];
    hovered_graphical_set?: ElementImageSet;
    hovered_row_color?: Color;
    inactive_column_ordering_ascending_button_style?: ButtonStyleSpecification;
    inactive_column_ordering_descending_button_style?: ButtonStyleSpecification;
    left_cell_padding?: int16;
    odd_row_graphical_set?: ElementImageSet;
    right_cell_padding?: int16;
    selected_clicked_graphical_set?: ElementImageSet;
    selected_graphical_set?: ElementImageSet;
    selected_hovered_graphical_set?: ElementImageSet;
    selected_row_color?: Color;
    top_cell_padding?: int16;
    type: 'table_style';
    vertical_line_color?: Color;
    /**
     * Required on the root style.
     */
    vertical_spacing?: int32 | SpacingItem[];
    wide_as_column_count?: boolean;
}
/**
 * The name of a {@link TechnologyPrototype | prototype:TechnologyPrototype}.
 * @example ```
"automated-rail-transportation"
```
 * @example ```
"steel-axe"
```
 */
type TechnologyID = string;
/**
 * Root style: `"technology_slot"`
 */
interface TechnologySlotStyleSpecification extends ButtonStyleSpecificationBase {
    /**
     * Required on the root style.
     */
    clicked_ingredients_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    clicked_overlay?: ElementImageSet;
    /**
     * Required on the root style.
     */
    default_background_shadow?: ElementImageSet;
    /**
     * Required on the root style.
     */
    default_ingredients_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    disabled_ingredients_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    drag_handle_style?: EmptyWidgetStyleSpecification;
    /**
     * Required on the root style.
     */
    highlighted_graphical_set?: ElementImageSet;
    /**
     * Required on the root style.
     */
    highlighted_ingredients_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    hovered_ingredients_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    hovered_level_band?: ElementImageSet;
    /**
     * Required on the root style.
     */
    hovered_level_font_color?: Color;
    /**
     * Required on the root style.
     */
    hovered_level_range_band?: ElementImageSet;
    /**
     * Required on the root style.
     */
    hovered_level_range_font_color?: Color;
    /**
     * Required on the root style.
     */
    ingredient_icon_overlap?: uint32;
    /**
     * Required on the root style.
     */
    ingredient_icon_size?: uint32;
    /**
     * Required on the root style.
     */
    ingredients_height?: uint32;
    /**
     * Required on the root style.
     */
    ingredients_padding?: uint32;
    /**
     * Required on the root style.
     */
    level_band?: ElementImageSet;
    /**
     * Required on the root style.
     */
    level_band_height?: uint32;
    /**
     * Required on the root style.
     */
    level_band_width?: uint32;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    level_font?: string;
    /**
     * Required on the root style.
     */
    level_font_color?: Color;
    /**
     * Required on the root style.
     */
    level_offset_x?: int32;
    /**
     * Required on the root style.
     */
    level_offset_y?: int32;
    /**
     * Required on the root style.
     */
    level_range_band?: ElementImageSet;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    level_range_font?: string;
    /**
     * Required on the root style.
     */
    level_range_font_color?: Color;
    /**
     * Required on the root style.
     */
    level_range_offset_x?: int32;
    /**
     * Required on the root style.
     */
    level_range_offset_y?: int32;
    /**
     * Required on the root style.
     */
    progress_bar?: ElementImageSet;
    /**
     * Required on the root style.
     */
    progress_bar_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    progress_bar_color?: Color;
    /**
     * Required on the root style.
     */
    progress_bar_height?: uint32;
    /**
     * Required on the root style.
     */
    progress_bar_shadow?: ElementImageSet;
    type: 'technology_slot_style';
}
/**
 * Loaded as one of the technology triggers, based on the value of the `type` key.
 */
type TechnologyTrigger = /**
 * Loaded when the `type` is `"mine-entity"`.
 */
MineEntityTechnologyTrigger | /**
 * Loaded when the `type` is `"craft-item"`.
 */
CraftItemTechnologyTrigger | /**
 * Loaded when the `type` is `"craft-fluid"`.
 */
CraftFluidTechnologyTrigger | /**
 * Loaded when the `type` is `"send-item-to-orbit"`.
 */
SendItemToOrbitTechnologyTrigger | /**
 * Loaded when the `type` is `"capture-spawner"`.
 */
CaptureSpawnerTechnologyTrigger | /**
 * Loaded when the `type` is `"build-entity"`.
 */
BuildEntityTechnologyTrigger | /**
 * Loaded when the `type` is `"create-space-platform"`.
 */
CreateSpacePlatformTechnologyTrigger | /**
 * Loaded when the `type` is `"scripted"`.
 */
ScriptedTechnologyTrigger;
/**
 * Either `count` or `count_formula` must be defined, never both.
 * @example ```
unit =
{
  count_formula = "2^(L-6)*1000",
  ingredients =
  {
    {"automation-science-pack", 1},
    {"logistic-science-pack", 1},
    {"chemical-science-pack", 1},
    {"production-science-pack", 1},
    {"utility-science-pack", 1},
    {"space-science-pack", 1}
  },
  time = 60
}
```
 */
interface TechnologyUnit {
    /**
     * How many units are needed. Must be `> 0`.
     */
    count?: uint64;
    /**
     * Formula that specifies how many units are needed per level of the technology.
     *
     * If the last characters of the prototype name are `-<number>`, the level is taken to be the number, e.g. `physical-projectile-damage-2` implies a number of `2`. This defaults to `1`. There does not need to be lower-level technologies for a technology to be detected as having a level, meaning a technology or sequence of upgrade technologies can begin at any number.
     *
     * For an infinite technology, the level begins at the given suffix (or `1` by default) and gains 1 level upon being researched, or if the `max_level` is reached, marked as completed. The initial level of a technology can not be greater than its `max_level`.
     *
     * `l` and `L` are provided as variables in the expression, they represent the current level of the technology.
     *
     * This formula can also be used at {@link runtime | runtime:LuaHelpers::evaluate_expression}.
     * @example ```
    count_formula = "2500*(L - 3)"
    ```
     */
    count_formula?: MathExpression;
    /**
     * List of ingredients needed for one unit of research.
     */
    ingredients: ResearchIngredient[];
    /**
     * How much time one unit takes to research. In a lab with a crafting speed of `1`, it corresponds to the number of seconds.
     */
    time: double;
}
interface TerritorySettings {
    /**
     * Minimum number of chunks a territory must have. Below this, it will get deleted.
     */
    minimum_territory_size?: uint32;
    /**
     * Mandatory if `units` is not empty.
     */
    territory_index_expression?: string;
    /**
     * The result will be converted to integer, clamped and used as an index for `units` array. Negative values will result in empty spawn location.
     */
    territory_variation_expression?: string;
    /**
     * Names of the {@link SegmentedUnitPrototype | prototype:SegmentedUnitPrototype}.
     */
    units?: EntityID[];
}
/**
 * Root style: `"textbox"`
 */
interface TextBoxStyleSpecification extends BaseStyleSpecification {
    /**
     * Required on the root style.
     */
    active_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    default_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    disabled_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    disabled_font_color?: Color;
    /**
     * Name of a {@link FontPrototype | prototype:FontPrototype}.
     *
     * Required on the root style.
     */
    font?: string;
    /**
     * Required on the root style.
     */
    font_color?: Color;
    /**
     * Required on the root style.
     */
    game_controller_hovered_background?: ElementImageSet;
    /**
     * Required on the root style.
     */
    rich_text_highlight_error_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_highlight_ok_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_highlight_warning_color?: Color;
    /**
     * Required on the root style.
     */
    rich_text_setting?: RichTextSetting;
    /**
     * Required on the root style.
     */
    selected_rich_text_highlight_error_color?: Color;
    /**
     * Required on the root style.
     */
    selected_rich_text_highlight_ok_color?: Color;
    /**
     * Required on the root style.
     */
    selected_rich_text_highlight_warning_color?: Color;
    /**
     * Required on the root style.
     */
    selection_background_color?: Color;
    type: 'textbox_style';
}
interface ThrowCapsuleAction {
    attack_parameters: AttackParameters;
    type: 'throw';
    /**
     * Whether using the capsule consumes an item from the stack.
     */
    uses_stack?: boolean;
}
interface ThrusterGraphicsSet extends WorkingVisualisations {
    /**
     * If true the starting frame will be randomized upon placement.
     */
    animation_random_start_frame?: boolean;
    flame?: Sprite;
    flame_effect?: EffectTexture;
    flame_effect_height?: float;
    flame_effect_offset?: float;
    flame_effect_width?: float;
    flame_half_height?: float;
    flame_position?: Vector;
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
type ThrusterPerformancePoint = {
    effectivity: double;
    fluid_usage: FluidAmount;
    fluid_volume: double;
} | [
    double,
    double,
    double
];
interface TileAndAlpha {
    alpha: float;
    tile: TileID;
}
/**
 * Used for particles created with {@link apply_tile_tint | prototype:CreateParticleTriggerEffectItem::apply_tile_tint} defined.
 */
interface TileBasedParticleTints {
    primary?: Color;
    secondary?: Color;
}
interface TileBuildSound {
    animated?: Sound;
    large?: Sound;
    medium?: Sound;
    small?: Sound;
}
/**
 * Defines restrictions on what tiles an entity can or must be built on.
 *
 * Note that once the entity has been placed, placing new tiles is not always restricted by these rules for performance reasons. In particular, for most entities these rules are only checked when placing tiles within the collision box of the entity. The exception to this are thrusters and asteroid collectors, for which the rules are always checked.
 */
interface TileBuildabilityRule {
    area: SimpleBoundingBox;
    colliding_tiles?: TileCollisionMaskConnector;
    remove_on_collision?: boolean;
    required_tiles?: TileCollisionMaskConnector;
}
/**
 * The base game provides common collision mask functions in a Lua file in the core {@link lualib | https://github.com/wube/factorio-data/blob/master/core/lualib/collision-mask-util.lua}.
 */
interface TileCollisionMaskConnector {
    /**
     * Every key in the dictionary is the name of one {@link layer | prototype:CollisionLayerPrototype} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    layers: Record<CollisionLayerID, true>;
}
/**
 * The name of an {@link TileEffectDefinition | prototype:TileEffectDefinition}.
 * @example ```
"water"
```
 */
type TileEffectDefinitionID = string;
/**
 * The name of a {@link TilePrototype | prototype:TilePrototype}.
 * @example ```
"grass-2"
```
 * @example ```
"landfill"
```
 */
type TileID = string;
/**
 * Name of an allowed tile, or a list of two tile names for entities allowed on transitions.
 */
type TileIDRestriction = TileID | [
    TileID,
    TileID
];
interface TileLightPictures extends TileSpriteLayout {
    /**
     * Only powers of 2 from 1 to 128 can be used. Square size of the tile arrangement this sprite is used for. Used to calculate the `width` and `height` of the sprite which cannot be set directly. (width or height) = size * 32 / scale.
     */
    size: uint32;
}
interface TileMainPictures extends TileSpriteLayout {
    /**
     * Probability of 1x1 (size = 1) version of tile must be 1.
     */
    probability?: double;
    /**
     * Only powers of 2 from 1 to 128 can be used. Square size of the tile arrangement this sprite is used for. Used to calculate the `width` and `height` of the sprite which cannot be set directly. (width or height) = size * 32 / scale.
     */
    size: uint32;
    weights?: double[];
}
/**
 * Coordinates of a tile on a map where each integer `x`/`y` represents a different tile. This uses the same format as {@link MapPosition | prototype:MapPosition}, except it rounds any non-integer `x`/`y` down to whole numbers. It can be specified either with or without explicit keys.
 */
type TilePosition = {
    x: int32;
    y: int32;
} | [
    int32,
    int32
];
type TileRenderLayer = /**
 * 64 layers. Used for tile sprites above background (e.g. transitions to out-of-map).
 */
'zero' | /**
 * 16 layers. Used for water related tile sprites. Water shaders are rendered above these layers.
 */
'water' | /**
 * 64 layers. Used for lowland tiles and tile transitions to water that are desired to be drawn under the ground sprites. Puddles are rendered above these layers.
 */
'water-overlay' | /**
 * 256 layers. Used for natural tile sprites above water. Global tile tint shaders are rendered above these layers.
 */
'ground-natural' | /**
 * 128 layers. Used for tile sprites which are intended to be above natural ground. Like tiles that player can build.
 */
'ground-artificial' | /**
 * 1 layer. The top most tile render layer.
 */
'top';
interface TileSpriteLayout {
    /**
     * Frame count.
     */
    count?: uint8;
    /**
     * Once the specified number of pictures is loaded, other pictures are loaded on other line. This is to allow having longer animations in matrix, to input files with too high width. The game engine limits the width of any input files to 8192px, so it is compatible with most graphics cards. 0 means that all the pictures are in one horizontal line.
     */
    line_length?: uint8;
    picture: FileName;
    scale?: float;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    y?: SpriteSizeType;
}
interface TileSpriteLayoutVariant {
    /**
     * Frame count.
     */
    count?: uint8;
    /**
     * Once the specified number of pictures is loaded, other pictures are loaded on other line. This is to allow having longer animations in matrix, to input files with too high width. The game engine limits the width of any input files to 8192px, so it is compatible with most graphics cards. 0 means that all the pictures are in one horizontal line.
     */
    line_length?: uint8;
    scale?: float;
    spritesheet?: FileName;
    /**
     * Height of the transition sprite in tiles. May be 1 or 2. It is forced to 1 for mask layers and for o_transition. A tile is considered 32px with scale 1 (so 64px with scale 0.5). Shift of the sprite will be adjusted such that the top 1x1 tile is centered on a tile being drawn (so it will be
     * ```
     * {0, 0.5*(tile_height - 1)}
     * ```
     * ) It can be anything between 1 to 8 for `background` layer if `draw_background_layer_under_tiles` is set to true.
     */
    tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    y?: SpriteSizeType;
}
/**
 * The properties from the parent TileSpriteLayoutVariant provide defaults for the TileTransitionVariantLayouts.
 *
 * The `{inner_corner | outer_corner | side | double_side | u_transition | o_transition}_*` properties provide defaults for the corresponding properties in the TileTransitionVariantLayouts. They are used when the TileTransitionVariantLayouts have the same layout. See the example below.
 * @example ```
-- all the layers use the same layout, at different offsets inside the spritesheet
layout =
{
  scale = 0.5,
  inner_corner_count = 8,
  outer_corner_count = 8,
  o_transition_count = 1,
  outer_corner_x = 576,
  u_transition_x = 1728,

  overlay = { y_offset = 0 },  -- 0 is default, but by defining overlay property, we enable the layer
  mask = { y_offset = 512 },
  background = { y_offset = 1024 }
}
```
 */
interface TileTransitionSpritesheetLayout extends TileSpriteLayoutVariant {
    /**
     * Only loaded if {@link TileTransitions::auxiliary_effect_mask_layout | prototype:TileTransitions::auxiliary_effect_mask_layout} is not defined in the TileTransitions that load this.
     */
    auxiliary_effect_mask?: TileTransitionVariantLayout;
    /**
     * Only loaded if {@link TileTransitions::background_layout | prototype:TileTransitions::background_layout} is not defined in the TileTransitions that load this.
     */
    background?: TileTransitionVariantLayout;
    /**
     * Only loaded if {@link TileTransitions::background_mask_layout | prototype:TileTransitions::background_mask_layout} is not defined in the TileTransitions that load this.
     */
    background_mask?: TileTransitionVariantLayout;
    double_side_count?: uint8;
    double_side_line_length?: uint8;
    double_side_scale?: float;
    double_side_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    double_side_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    double_side_y?: SpriteSizeType;
    /**
     * Only loaded if {@link TileTransitions::effect_map_layout | prototype:TileTransitions::effect_map_layout} is not defined in the TileTransitions that load this.
     */
    effect_map?: TileTransitionVariantLayout;
    inner_corner_count?: uint8;
    inner_corner_line_length?: uint8;
    inner_corner_scale?: float;
    inner_corner_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    inner_corner_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    inner_corner_y?: SpriteSizeType;
    /**
     * Only loaded if {@link TileTransitions::lightmap_layout | prototype:TileTransitions::lightmap_layout} is not defined in the TileTransitions that load this.
     */
    lightmap?: TileTransitionVariantLayout;
    /**
     * Only loaded if {@link TileTransitions::mask_layout | prototype:TileTransitions::mask_layout} is not defined in the TileTransitions that load this.
     */
    mask?: TileTransitionVariantLayout;
    o_transition_count?: uint8;
    o_transition_line_length?: uint8;
    o_transition_scale?: float;
    o_transition_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    o_transition_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    o_transition_y?: SpriteSizeType;
    outer_corner_count?: uint8;
    outer_corner_line_length?: uint8;
    outer_corner_scale?: float;
    outer_corner_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    outer_corner_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    outer_corner_y?: SpriteSizeType;
    /**
     * Only loaded if {@link TileTransitions::overlay_layout | prototype:TileTransitions::overlay_layout} is not defined in the TileTransitions that load this.
     */
    overlay?: TileTransitionVariantLayout;
    side_count?: uint8;
    side_line_length?: uint8;
    side_scale?: float;
    side_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    side_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    side_y?: SpriteSizeType;
    u_transition_count?: uint8;
    u_transition_line_length?: uint8;
    u_transition_scale?: float;
    u_transition_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    u_transition_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    u_transition_y?: SpriteSizeType;
}
/**
 * The properties from the parent TileSpriteLayoutVariant provide defaults for the properties defined here.
 *
 * The `{inner_corner | outer_corner | side | double_side | u_transition | o_transition}_*` properties provide defaults for the properties inside the specific variant. They are used to specify select values for the variant without creating the table for the variant.
 *
 * These various ways to define the variants are also shown in the examples below.
 * @example ```
-- longest version, using TileSpriteLayoutVariant tables for each variant
{
  inner_corner =
  {
    scale = 0.5,
    count = 8,
  },
  outer_corner =
  {
    scale = 0.5,
    count = 8,
    x = 576
  },
  u_transition  =
  {
    scale = 0.5,
    count = 1,
    x = 1728
  },
  [...]
}
```
 * @example ```
-- The above version is quite verbose, scale is duplicated in each variant layout.
-- So it is possible to define default value of each property of TileSpriteLayoutVariant directly in TileTransitionVariantLayout:
{
  scale = 0.5,
  inner_corner =
  {
    count = 8,
  },
  outer_corner =
  {
    count = 8,
    x = 576
  },
  u_transition  =
  {
    count = 1,
    x = 1728
  },
  [...]
}
```
 * @example ```
-- The above version is creating a table to just specify inner_corner has 8 count. It can be shorter by using variant prefix properties:
{
  scale = 0.5,
  inner_corner_count = 8,
  outer_corner_count = 8,
  u_transition_count = 1,
  outer_corner_x = 576,
  u_transition_x = 1728,
  [...]
}
```
 */
interface TileTransitionVariantLayout extends TileSpriteLayoutVariant {
    /**
     * Defaults to the values set in the `double_side_*` properties.
     */
    double_side?: TileSpriteLayoutVariant;
    double_side_count?: uint8;
    double_side_line_length?: uint8;
    double_side_scale?: float;
    double_side_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    double_side_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    double_side_y?: SpriteSizeType;
    /**
     * Defaults to the values set in the `inner_corner_*` properties.
     */
    inner_corner?: TileSpriteLayoutVariant;
    inner_corner_count?: uint8;
    inner_corner_line_length?: uint8;
    inner_corner_scale?: float;
    inner_corner_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    inner_corner_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    inner_corner_y?: SpriteSizeType;
    /**
     * Defaults to the values set in the `o_transition_*` properties.
     */
    o_transition?: TileSpriteLayoutVariant;
    o_transition_count?: uint8;
    o_transition_line_length?: uint8;
    o_transition_scale?: float;
    o_transition_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    o_transition_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    o_transition_y?: SpriteSizeType;
    /**
     * Defaults to the values set in the `outer_corner_*` properties.
     */
    outer_corner?: TileSpriteLayoutVariant;
    outer_corner_count?: uint8;
    outer_corner_line_length?: uint8;
    outer_corner_scale?: float;
    outer_corner_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    outer_corner_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    outer_corner_y?: SpriteSizeType;
    /**
     * Defaults to the values set in the `side_*` properties.
     */
    side?: TileSpriteLayoutVariant;
    side_count?: uint8;
    side_line_length?: uint8;
    side_scale?: float;
    side_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    side_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    side_y?: SpriteSizeType;
    /**
     * Defaults to the values set in the `u_transition_*` properties.
     */
    u_transition?: TileSpriteLayoutVariant;
    u_transition_count?: uint8;
    u_transition_line_length?: uint8;
    u_transition_scale?: float;
    u_transition_tile_height?: uint8;
    /**
     * Horizontal position of the sprite in the source file in pixels.
     */
    u_transition_x?: SpriteSizeType;
    /**
     * Vertical position of the sprite in the source file in pixels.
     */
    u_transition_y?: SpriteSizeType;
    x_offset?: SpriteSizeType;
    y_offset?: SpriteSizeType;
}
/**
 * Used for {@link TilePrototype | prototype:TilePrototype} graphics.
 *
 * Use `layout` with `spritesheet` to define all the tile layers inside the `layout` property. The `*_enabled`, `*_layout` and `*_spritesheet` properties can be used to override specific layers of a reused layout.
 */
interface TileTransitions {
    apply_effect_color_to_overlay?: boolean;
    apply_waving_effect_on_background_mask?: boolean;
    apply_waving_effect_on_masks?: boolean;
    auxiliary_effect_mask_enabled?: boolean;
    /**
     * Overrides the `auxiliary_effect_mask` definition inside `layout`.
     */
    auxiliary_effect_mask_layout?: TileTransitionVariantLayout;
    /**
     * Only loaded if `layout` or `auxiliary_effect_mask_layout` is defined.
     *
     * Default spritesheet for `auxiliary_effect_mask_layout` and `layout.auxiliary_effect_mask`.
     */
    auxiliary_effect_mask_spritesheet?: FileName;
    background_enabled?: boolean;
    background_layer_group?: TileRenderLayer;
    /**
     * If drawing under water which is supposed to yield water mask, set this to `false` to not mess up the water mask.
     */
    background_layer_occludes_light?: boolean;
    background_layer_offset?: int8;
    /**
     * Overrides the `background` definition inside `layout`.
     */
    background_layout?: TileTransitionVariantLayout;
    background_mask_enabled?: boolean;
    /**
     * Overrides the `background_mask` definition inside `layout`.
     */
    background_mask_layout?: TileTransitionVariantLayout;
    /**
     * Only loaded if `layout` or `background_mask_layout` is defined.
     *
     * Default spritesheet for `background_mask_layout` and `layout.background_mask`.
     */
    background_mask_spritesheet?: FileName;
    /**
     * Only loaded if `layout` or `background_layout` is defined.
     *
     * Default spritesheet for `background_layout` and `layout.background`.
     */
    background_spritesheet?: FileName;
    double_side_variations_in_group?: uint8;
    double_side_weights?: float[];
    draw_background_layer_under_tiles?: boolean;
    draw_simple_outer_corner_over_diagonal?: boolean;
    effect_map_enabled?: boolean;
    /**
     * Overrides the `effect_map` definition inside `layout`.
     */
    effect_map_layout?: TileTransitionVariantLayout;
    /**
     * Only loaded if `layout` or `effect_map_layout` is defined.
     *
     * Default spritesheet for `effect_map_layout` and `layout.effect_map`.
     */
    effect_map_spritesheet?: FileName;
    inner_corner_weights?: float[];
    layout?: TileTransitionSpritesheetLayout;
    lightmap_enabled?: boolean;
    /**
     * Overrides the `lightmap` definition inside `layout`.
     */
    lightmap_layout?: TileTransitionVariantLayout;
    /**
     * Only loaded if `layout` or `lightmap_layout` is defined.
     *
     * Default spritesheet for `lightmap_layout` and `layout.lightmap`.
     */
    lightmap_spritesheet?: FileName;
    mask_enabled?: boolean;
    /**
     * Overrides the `mask` definition inside `layout`.
     */
    mask_layout?: TileTransitionVariantLayout;
    /**
     * Only loaded if `layout` or `mask_layout` is defined.
     *
     * Default spritesheet for `mask_layout` and `layout.mask`.
     */
    mask_spritesheet?: FileName;
    masked_background_layer_offset?: int8;
    masked_overlay_layer_offset?: int8;
    offset_background_layer_by_tile_layer?: boolean;
    outer_corner_weights?: float[];
    overlay_enabled?: boolean;
    overlay_layer_group?: TileRenderLayer;
    overlay_layer_offset?: int8;
    /**
     * Overrides the `overlay` definition inside `layout`.
     */
    overlay_layout?: TileTransitionVariantLayout;
    side_variations_in_group?: uint8;
    side_weights?: float[];
    /**
     * Default spritesheet for all TileSpriteLayouts.
     */
    spritesheet?: FileName;
    u_transition_weights?: float[];
    water_patch?: Sprite;
    waving_effect_time_scale?: float;
}
interface TileTransitionsBetweenTransitions extends TileTransitions {
    transition_group1: uint8;
    transition_group2: uint8;
}
interface TileTransitionsToTiles extends TileTransitions {
    to_tiles: TileID[];
    transition_group: uint8;
}
interface TileTransitionsVariants {
    empty_transitions?: boolean;
    light?: TileLightPictures[];
    main?: TileMainPictures[];
    material_background?: MaterialTextureParameters;
    /**
     * Must have the same `count` as material_background.
     */
    material_light?: MaterialTextureParameters;
    material_texture_height_in_tiles?: uint8;
    material_texture_width_in_tiles?: uint8;
    /**
     * Only loaded, and mandatory if `empty_transitions` is `false`.
     */
    transition?: TileTransitions;
}
interface TimeElapsedTipTrigger {
    ticks: uint32;
    type: 'time-elapsed';
}
interface TimeSinceLastTipActivationTipTrigger {
    ticks: MapTick;
    type: 'time-since-last-tip-activation';
}
/**
 * One frame in time for a Bezier interpolation.
 */
interface TintProcessionBezierControlPoint {
    /**
     * `opacity` and `opacity_t` interpolate a double smoothly over time.
     */
    opacity?: double;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    opacity_t?: double;
    /**
     * Mandatory if `opacity` or `tint_upper` or `tint_lower` is defined.
     */
    timestamp?: MapTick;
    /**
     * `tint_lower` and `tint_lower_t` interpolate a color smoothly over time.
     */
    tint_lower?: Color;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    tint_lower_t?: Color;
    /**
     * `tint_upper` and `tint_upper_t` interpolate a color smoothly over time.
     */
    tint_upper?: Color;
    /**
     * Bidirectional tangent at the given timestamp.
     */
    tint_upper_t?: Color;
}
/**
 * Fullscreen overlay which blends gradient from top to bottom edge of the screen using {@link pre-multiplied alpha blending | prototype:BlendMode::normal}.
 */
interface TintProcessionLayer {
    frames: TintProcessionBezierControlPoint[];
    render_layer?: RenderLayer;
    type: 'tint';
}
/**
 * This is used by {@link TipsAndTricksItem | prototype:TipsAndTricksItem} for the initial starting status. One of the following values:
 */
type TipStatus = /**
 * The tip is hidden.
 */
'locked' | /**
 * Same as `"locked"`.
 */
'optional' | /**
 * The {@link trigger | prototype:TipsAndTricksItem::trigger} for the tip was already met, but the tip is still hidden because of dependencies.
 */
'dependencies-not-met' | /**
 * Not suggested by trigger yet, but visible in the window. This is also the state that tips are left in when the /unlock-tips command is used in-game.
 */
'unlocked' | /**
 * The dependencies and triggers are met, the game suggests the tip, shows the notification icon in the GUI.
 */
'suggested' | 'not-to-be-suggested' | /**
 * The tip is considered completed.
 */
'completed-without-tutorial' | /**
 * The tip is considered completed.
 */
'completed';
/**
 * Loaded as one of the tip triggers, based on the value of the `type` key.
 */
type TipTrigger = /**
 * Loaded when the `type` is `"or"`.
 */
OrTipTrigger | /**
 * Loaded when the `type` is `"and"`.
 */
AndTipTrigger | /**
 * Loaded when the `type` is `"sequence"`.
 */
SequenceTipTrigger | /**
 * Loaded when the `type` is `"dependencies-met"`.
 */
DependenciesMetTipTrigger | /**
 * Loaded when the `type` is `"time-elapsed"`.
 */
TimeElapsedTipTrigger | /**
 * Loaded when the `type` is `"time-since-last-tip-activation"`.
 */
TimeSinceLastTipActivationTipTrigger | /**
 * Loaded when the `type` is `"research"`.
 */
ResearchTechnologyTipTrigger | /**
 * Loaded when the `type` is `"research-with-science-pack"`.
 */
ResearchWithSciencePackTipTrigger | /**
 * Loaded when the `type` is `"unlock-recipe"`.
 */
UnlockRecipeTipTrigger | /**
 * Loaded when the `type` is `"craft-item"`.
 */
CraftItemTipTrigger | /**
 * Loaded when the `type` is `"build-entity"`.
 */
BuildEntityTipTrigger | /**
 * Loaded when the `type` is `"manual-transfer"`.
 */
ManualTransferTipTrigger | /**
 * Loaded when the `type` is `"module-transfer"`.
 */
ModuleTransferTipTrigger | /**
 * Loaded when the `type` is `"stack-transfer"`.
 */
StackTransferTipTrigger | /**
 * Loaded when the `type` is `"entity-transfer"`.
 */
EntityTransferTipTrigger | /**
 * Loaded when the `type` is `"drop-item"`.
 */
DropItemTipTrigger | /**
 * Loaded when the `type` is `"set-recipe"`.
 */
SetRecipeTipTrigger | /**
 * Loaded when the `type` is `"set-filter"`.
 */
SetFilterTipTrigger | /**
 * Loaded when the `type` is `"limit-chest"`.
 */
LimitChestTipTrigger | /**
 * Loaded when the `type` is `"use-pipette"`.
 */
UsePipetteTipTrigger | /**
 * Loaded when the `type` is `"set-logistic-request"`.
 */
SetLogisticRequestTipTrigger | /**
 * Loaded when the `type` is `"use-confirm"`.
 */
UseConfirmTipTrigger | /**
 * Loaded when the `type` is `"toggle-show-entity-info"`.
 */
ToggleShowEntityInfoTipTrigger | /**
 * Loaded when the `type` is `"generating-power"`.
 */
GeneratingPowerTipTrigger | /**
 * Loaded when the `type` is `"low-power"`.
 */
LowPowerTipTrigger | /**
 * Loaded when the `type` is `"paste-entity-settings"`.
 */
PasteEntitySettingsTipTrigger | /**
 * Loaded when the `type` is `"fast-replace"`.
 */
FastReplaceTipTrigger | /**
 * Loaded when the `type` is `"group-attack"`.
 */
GroupAttackTipTrigger | /**
 * Loaded when the `type` is `"fast-belt-bend"`.
 */
FastBeltBendTipTrigger | /**
 * Loaded when the `type` is `"belt-traverse"`.
 */
BeltTraverseTipTrigger | /**
 * Loaded when the `type` is `"place-equipment"`.
 */
PlaceEquipmentTipTrigger | /**
 * Loaded when the `type` is `"clear-cursor"`.
 */
ClearCursorTipTrigger | /**
 * Loaded when the `type` is `"rotate-entity"`.
 */
RotateEntityTipTrigger | /**
 * Loaded when the `type` is `"flip-entity"`.
 */
FlipEntityTipTrigger | /**
 * Loaded when the `type` is `"alternative-build"`.
 */
AlternativeBuildTipTrigger | /**
 * Loaded when the `type` is `"gate-over-rail-build"`.
 */
GateOverRailBuildTipTrigger | /**
 * Loaded when the `type` is `"manual-wire-drag"`.
 */
ManualWireDragTipTrigger | /**
 * Loaded when the `type` is `"shoot"`.
 */
ShootTipTrigger | /**
 * Loaded when the `type` is `"change-surface"`.
 */
ChangeSurfaceTipTrigger | /**
 * Loaded when the `type` is `"apply-starter-pack"`.
 */
ApplyStarterPackTipTrigger | /**
 * Loaded when the `type` is `"mine-item-by-robot"`.
 */
MineItemByRobotTipTrigger | /**
 * Loaded when the `type` is `"build-entity-by-robot"`.
 */
BuildEntityByRobotTipTrigger | /**
 * Loaded when the `type` is `"plan-train-path"`.
 */
PlanTrainPathTipTrigger | /**
 * Loaded when the `type` is `"use-rail-planner"`.
 */
UseRailPlannerTipTrigger | /**
 * Loaded when the `type` is `"toggle-rail-layer"`.
 */
ToggleRailLayerTipTrigger | /**
 * Loaded when the `type` is `"enter-vehicle"`.
 */
EnterVehicleTipTrigger | /**
 * Loaded when the `type` is `"send-spidertron"`.
 */
SendSpidertronTipTrigger | /**
 * Loaded when the `type` is `"activate-paste"`.
 */
ActivatePasteTipTrigger | /**
 * Loaded when the `type` is `"kill"`.
 */
KillTipTrigger;
interface ToggleRailLayerTipTrigger extends CountBasedTipTrigger {
    type: 'toggle-rail-layer';
}
/**
 * Triggered when the player turns "alt-mode" on or off.
 */
interface ToggleShowEntityInfoTipTrigger extends CountBasedTipTrigger {
    type: 'toggle-show-entity-info';
}
interface TrainBrakingForceBonusModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'train-braking-force-bonus';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface TrainPathFinderConstants {
    signal_reserved_by_circuit_network_penalty: uint32;
    stopped_manually_controlled_train_penalty: uint32;
    stopped_manually_controlled_train_without_passenger_penalty: uint32;
    train_arriving_to_signal_penalty: uint32;
    train_arriving_to_station_penalty: uint32;
    train_auto_without_schedule_penalty: uint32;
    train_in_station_penalty: uint32;
    train_in_station_with_no_other_valid_stops_in_schedule: uint32;
    train_stop_penalty: uint32;
    train_waiting_at_signal_penalty: uint32;
    /**
     * Must be >= 0.
     */
    train_waiting_at_signal_tick_multiplier_penalty: float;
    train_with_no_path_penalty: uint32;
}
interface TrainStopDrawingBoxes {
    east: BoundingBox;
    north: BoundingBox;
    south: BoundingBox;
    west: BoundingBox;
}
interface TrainStopLight {
    light: LightDefinition;
    picture: Sprite4Way;
    red_picture: Sprite4Way;
}
interface TrainVisualizationConstants {
    box_length: float;
    box_width: float;
    connection_distance: float;
    final_margin: float;
    joint_distance: float;
    last_box_color: Color;
    last_reverse_box_color: Color;
    not_last_box_color: Color;
    reverse_box_color: Color;
    stock_number_scale: float;
}
interface TransitionApplication {
    offset?: boolean;
    pod_offset?: boolean;
    rotation?: boolean;
}
interface TransportBeltAnimationSet {
    alternate?: boolean;
    animation_set: RotatedAnimation;
    belt_reader?: BeltReaderLayer[];
    east_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    east_index_frozen?: uint8;
    ending_east_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    ending_east_index_frozen?: uint8;
    ending_north_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    ending_north_index_frozen?: uint8;
    ending_south_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    ending_south_index_frozen?: uint8;
    ending_west_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    ending_west_index_frozen?: uint8;
    frozen_patch?: RotatedSprite;
    north_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    north_index_frozen?: uint8;
    south_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    south_index_frozen?: uint8;
    starting_east_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    starting_east_index_frozen?: uint8;
    starting_north_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    starting_north_index_frozen?: uint8;
    starting_south_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    starting_south_index_frozen?: uint8;
    starting_west_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    starting_west_index_frozen?: uint8;
    west_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    west_index_frozen?: uint8;
}
interface TransportBeltAnimationSetWithCorners extends TransportBeltAnimationSet {
    east_to_north_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    east_to_north_index_frozen?: uint8;
    east_to_south_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    east_to_south_index_frozen?: uint8;
    north_to_east_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    north_to_east_index_frozen?: uint8;
    north_to_west_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    north_to_west_index_frozen?: uint8;
    south_to_east_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    south_to_east_index_frozen?: uint8;
    south_to_west_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    south_to_west_index_frozen?: uint8;
    west_to_north_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    west_to_north_index_frozen?: uint8;
    west_to_south_index?: uint8;
    /**
     * Only loaded if `frozen_patch` is defined.
     */
    west_to_south_index_frozen?: uint8;
}
/**
 * Used to define the graphics for the (in vanilla) yellow frame that is used when a {@link TransportBeltPrototype | prototype:TransportBeltPrototype} is connected to the circuit network.
 */
interface TransportBeltConnectorFrame {
    frame_back_patch?: SpriteVariations;
    frame_front_patch?: SpriteVariations;
    frame_main: AnimationVariations;
    frame_main_scanner: Animation;
    frame_main_scanner_cross_horizontal_end_shift: Vector;
    frame_main_scanner_cross_horizontal_rotation: RealOrientation;
    frame_main_scanner_cross_horizontal_start_shift: Vector;
    frame_main_scanner_cross_horizontal_y_scale: float;
    frame_main_scanner_cross_vertical_end_shift: Vector;
    frame_main_scanner_cross_vertical_rotation: RealOrientation;
    frame_main_scanner_cross_vertical_start_shift: Vector;
    frame_main_scanner_cross_vertical_y_scale: float;
    frame_main_scanner_horizontal_end_shift: Vector;
    frame_main_scanner_horizontal_rotation: RealOrientation;
    frame_main_scanner_horizontal_start_shift: Vector;
    frame_main_scanner_horizontal_y_scale: float;
    frame_main_scanner_movement_speed: float;
    frame_main_scanner_nw_ne: Animation;
    frame_main_scanner_sw_se: Animation;
    frame_main_scanner_vertical_end_shift: Vector;
    frame_main_scanner_vertical_rotation: RealOrientation;
    frame_main_scanner_vertical_start_shift: Vector;
    frame_main_scanner_vertical_y_scale: float;
    frame_shadow: AnimationVariations;
}
interface TravelToSpacePlatformsModifier extends BoolModifier {
    type: 'unlock-travel-to-space-platforms';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * {@link TreePrototype | prototype:TreePrototype}s develop over time. To introduce visual fidelity, the shape of the plant is shrunk and distorted using a warp texture, and it slowly retracts back into its grown state.
 */
interface TreeGrowth {
    /**
     * Encodes the initial UV offset at a given pixel, used to sample {@link TreeGrowth::trunk_warp | prototype:TreeGrowth::trunk_warp}.
     *
     * The offset is calculated like in the following pseudocode:
     * ```
     * vec2 growthWarpLinear = vec2((growthWarp.r - 0.5) * 2 * pow(time, 2.546872), 0);
     * vec2 growthWarpQuadratic = (uv - vec2(0.3, 0.2)) * pow(growthWarp.g * pow(time, 4.06187), 2) * 1000;
     * vec2 growthWarpUVOffset = clamp(growthWarpLinear + growthWarpQuadratic + uv, 0, 1);
     * ```
     */
    growth_warp: Sprite;
    /**
     * Encodes the point in time (0-1) since the plant started growing, at which a given pixel of the *leaves* texture becomes visible.
     *
     * This is a grayscale texture where white is t=0 (beginning of growth) and black is t=1 (end of growth).
     */
    harvest_alpha: Sprite;
    /**
     * Encodes the UV offset at a given pixel, used to sample the leaves texture.
     *
     * The final UV is calculated like in the following pseudocode:
     * ```
     * vec2 harvestWarpLinear = (harvestWarp.rg - 0.5) * 2 * pow(time, 2.546872);
     * vec2 harvestUV = clamp(trunkUV + harvestWarpLinear, 0, 1);
     * ```
     *
     * See {@link TreeGrowth::trunk_warp | prototype:TreeGrowth::trunk_warp} for how `trunkUV` is calculated.
     */
    harvest_warp: Sprite;
    /**
     * Exponent for the easing function of the growth progress (progress ^ progressExponent) which is used by the growth animation.
     */
    progress_exponent: float;
    /**
     * Encodes the point in time (0-1) since the plant started growing, at which a given pixel of the *shadow* texture becomes visible.
     *
     * This is a grayscale texture where white is t=0 (beginning of growth) and black is t=1 (end of growth).
     */
    shadow_alpha: Sprite;
    /**
     * Encodes the UV offset at a given pixel, used to sample the shadow texture.
     *
     * The final UV is calculated like in the following pseudocode:
     * ```
     * vec2 shadowWarpLinear = (shadowWarp.rg - 0.5) * 2 * pow(time, 2.546872);
     * vec2 shadowUV = clamp(uv + shadowWarpLinear, 0, 1);
     * ```
     */
    shadow_warp: Sprite;
    /**
     * Encodes the point in time (0-1) since the plant started growing, at which a given pixel of the *trunk* texture becomes visible.
     *
     * This is a grayscale texture where white is t=0 (beginning of growth) and black is t=1 (end of growth).
     */
    trunk_alpha: Sprite;
    /**
     * Encodes the UV offset at a given pixel, used to sample the trunk texture, and {@link TreeGrowth::harvest_warp | prototype:TreeGrowth::harvest_warp}.
     *
     * The final UV is calculated like in the following pseudocode:
     * ```
     * vec2 trunkWarpLinear = (trunkWarp.rg - 0.5) * 2 * pow(time, 2.546872);
     * vec2 trunkUV = clamp(growthWarpUVOffset + trunkWarpLinear + growthWarpQuadratic, 0, 1);
     * ```
     *
     * See {@link TreeGrowth::growth_warp | prototype:TreeGrowth::growth_warp} for how `growthWarpQuadratic` and `growthWarpUVOffset` are calculated.
     */
    trunk_warp: Sprite;
}
/**
 * Tree has number of "dying" stages, which is deduced from frame count of `shadow` if shadow is defined, otherwise from frame count of `trunk`. The frame count of `leaves` has to be one less than the deduced number of stages, as the last stage is always assumed to be leafless.
 */
interface TreeVariation {
    branch_generation: CreateParticleTriggerEffectItem;
    /**
     * This value is multiplied with the percent of health lost.
     */
    branches_when_damaged?: uint8;
    branches_when_destroyed?: uint8;
    branches_when_mined_automatically?: uint8;
    branches_when_mined_manually?: uint8;
    /**
     * Only loaded if `shadow` is present. Defaults to `shadow.frame_count - 1`.
     */
    disable_shadow_distortion_beginning_at_frame?: uint32;
    leaf_generation: CreateParticleTriggerEffectItem;
    leaves: Animation;
    /**
     * This value is multiplied with the percent of health lost.
     */
    leaves_when_damaged?: uint8;
    leaves_when_destroyed?: uint8;
    leaves_when_mined_automatically?: uint8;
    leaves_when_mined_manually?: uint8;
    /**
     * Normal must have the same frame_count as `leaves`.
     */
    normal?: Animation;
    /**
     * Overlay must have the same frame_count as `leaves`. Won't be tinted by the tree color unless `apply_runtime_tint` is set to `true` in the sprite definition. See {@link here | https://forums.factorio.com/viewtopic.php?p=547758#p547758}.
     */
    overlay?: Animation;
    /**
     * Shadow must have 1 more `frame_count` than `leaves`.
     */
    shadow?: Animation;
    /**
     * If `shadow` is not specified, this has to have one more frame than `leaves`.
     */
    trunk: Animation;
    underwater?: Animation;
    underwater_layer_offset?: int8;
    water_reflection?: WaterReflectionDefinition;
}
/**
 * Loaded as one of the {@link TriggerItem | prototype:TriggerItem} extensions, based on the value of the `type` key.
 */
type Trigger = (/**
 * Loaded when the `type` is `"direct"`.
 */
DirectTriggerItem | /**
 * Loaded when the `type` is `"area"`.
 */
AreaTriggerItem | /**
 * Loaded when the `type` is `"line"`.
 */
LineTriggerItem | /**
 * Loaded when the `type` is `"cluster"`.
 */
ClusterTriggerItem) | (/**
 * Loaded when the `type` is `"direct"`.
 */
DirectTriggerItem | /**
 * Loaded when the `type` is `"area"`.
 */
AreaTriggerItem | /**
 * Loaded when the `type` is `"line"`.
 */
LineTriggerItem | /**
 * Loaded when the `type` is `"cluster"`.
 */
ClusterTriggerItem)[];
/**
 * Loaded as one of the {@link TriggerDeliveryItem | prototype:TriggerDeliveryItem} extensions, based on the value of the `type` key.
 */
type TriggerDelivery = /**
 * Loaded when the `type` is `"instant"`.
 */
InstantTriggerDelivery | /**
 * Loaded when the `type` is `"projectile"`.
 */
ProjectileTriggerDelivery | /**
 * Loaded when the `type` is `"beam"`.
 */
BeamTriggerDelivery | /**
 * Loaded when the `type` is `"stream"`.
 */
StreamTriggerDelivery | /**
 * Loaded when the `type` is `"artillery"`.
 */
ArtilleryTriggerDelivery | /**
 * Loaded when the `type` is `"chain"`.
 */
ChainTriggerDelivery | /**
 * Loaded when the `type` is `"delayed"`.
 */
DelayedTriggerDelivery;
/**
 * The abstract base of all {@link TriggerDeliveries | prototype:TriggerDelivery}.
 */
interface TriggerDeliveryItem {
    /**
     * Provides the source of the TriggerDelivery as both the source and target of the effect.
     */
    source_effects?: TriggerEffect;
    target_effects?: TriggerEffect;
}
/**
 * Loaded as one of the {@link TriggerEffectItem | prototype:TriggerEffectItem} extensions, based on the value of the `type` key.
 */
type TriggerEffect = (/**
 * Loaded when the `type` is `"damage"`.
 */
DamageEntityTriggerEffectItem | /**
 * Loaded when the `type` is `"damage-tile"`.
 */
DamageTileTriggerEffectItem | /**
 * Loaded when the `type` is `"create-entity"`.
 */
CreateEntityTriggerEffectItem | /**
 * Loaded when the `type` is `"create-explosion"`.
 */
CreateExplosionTriggerEffectItem | /**
 * Loaded when the `type` is `"create-fire"`.
 */
CreateFireTriggerEffectItem | /**
 * Loaded when the `type` is `"create-smoke"`.
 */
CreateSmokeTriggerEffectItem | /**
 * Loaded when the `type` is `"create-trivial-smoke"`.
 */
CreateTrivialSmokeEffectItem | /**
 * Loaded when the `type` is `"create-asteroid-chunk"`.
 */
CreateAsteroidChunkEffectItem | /**
 * Loaded when the `type` is `"create-particle"`.
 */
CreateParticleTriggerEffectItem | /**
 * Loaded when the `type` is `"create-sticker"`.
 */
CreateStickerTriggerEffectItem | /**
 * Loaded when the `type` is `"create-decorative"`.
 */
CreateDecorativesTriggerEffectItem | /**
 * Loaded when the `type` is `"nested-result"`.
 */
NestedTriggerEffectItem | /**
 * Loaded when the `type` is `"play-sound"`.
 */
PlaySoundTriggerEffectItem | /**
 * Loaded when the `type` is `"push-back"`.
 */
PushBackTriggerEffectItem | /**
 * Loaded when the `type` is `"destroy-cliffs"`.
 */
DestroyCliffsTriggerEffectItem | /**
 * Loaded when the `type` is `"show-explosion-on-chart"`.
 */
ShowExplosionOnChartTriggerEffectItem | /**
 * Loaded when the `type` is `"insert-item"`.
 */
InsertItemTriggerEffectItem | /**
 * Loaded when the `type` is `"script"`.
 */
ScriptTriggerEffectItem | /**
 * Loaded when the `type` is `"set-tile"`.
 */
SetTileTriggerEffectItem | /**
 * Loaded when the `type` is `"invoke-tile-trigger"`.
 */
InvokeTileEffectTriggerEffectItem | /**
 * Loaded when the `type` is `"destroy-decoratives"`.
 */
DestroyDecorativesTriggerEffectItem | /**
 * Loaded when the `type` is `"camera-effect"`.
 */
CameraEffectTriggerEffectItem | /**
 * Loaded when the `type` is `"activate-impact"`.
 */
ActivateImpactTriggerEffectItem | /**
 * Loaded when the `type` is `"create-pollution"`.
 */
CreatePollutionTriggerEffectItem) | (/**
 * Loaded when the `type` is `"damage"`.
 */
DamageEntityTriggerEffectItem | /**
 * Loaded when the `type` is `"damage-tile"`.
 */
DamageTileTriggerEffectItem | /**
 * Loaded when the `type` is `"create-entity"`.
 */
CreateEntityTriggerEffectItem | /**
 * Loaded when the `type` is `"create-explosion"`.
 */
CreateExplosionTriggerEffectItem | /**
 * Loaded when the `type` is `"create-fire"`.
 */
CreateFireTriggerEffectItem | /**
 * Loaded when the `type` is `"create-smoke"`.
 */
CreateSmokeTriggerEffectItem | /**
 * Loaded when the `type` is `"create-trivial-smoke"`.
 */
CreateTrivialSmokeEffectItem | /**
 * Loaded when the `type` is `"create-asteroid-chunk"`.
 */
CreateAsteroidChunkEffectItem | /**
 * Loaded when the `type` is `"create-particle"`.
 */
CreateParticleTriggerEffectItem | /**
 * Loaded when the `type` is `"create-sticker"`.
 */
CreateStickerTriggerEffectItem | /**
 * Loaded when the `type` is `"create-decorative"`.
 */
CreateDecorativesTriggerEffectItem | /**
 * Loaded when the `type` is `"nested-result"`.
 */
NestedTriggerEffectItem | /**
 * Loaded when the `type` is `"play-sound"`.
 */
PlaySoundTriggerEffectItem | /**
 * Loaded when the `type` is `"push-back"`.
 */
PushBackTriggerEffectItem | /**
 * Loaded when the `type` is `"destroy-cliffs"`.
 */
DestroyCliffsTriggerEffectItem | /**
 * Loaded when the `type` is `"show-explosion-on-chart"`.
 */
ShowExplosionOnChartTriggerEffectItem | /**
 * Loaded when the `type` is `"insert-item"`.
 */
InsertItemTriggerEffectItem | /**
 * Loaded when the `type` is `"script"`.
 */
ScriptTriggerEffectItem | /**
 * Loaded when the `type` is `"set-tile"`.
 */
SetTileTriggerEffectItem | /**
 * Loaded when the `type` is `"invoke-tile-trigger"`.
 */
InvokeTileEffectTriggerEffectItem | /**
 * Loaded when the `type` is `"destroy-decoratives"`.
 */
DestroyDecorativesTriggerEffectItem | /**
 * Loaded when the `type` is `"camera-effect"`.
 */
CameraEffectTriggerEffectItem | /**
 * Loaded when the `type` is `"activate-impact"`.
 */
ActivateImpactTriggerEffectItem | /**
 * Loaded when the `type` is `"create-pollution"`.
 */
CreatePollutionTriggerEffectItem)[];
/**
 * The abstract base of all {@link TriggerEffects | prototype:TriggerEffect}.
 */
interface TriggerEffectItem {
    affects_target?: boolean;
    /**
     * Guaranteed to work with {@link EntityWithHealthPrototype::damaged_trigger_effect | prototype:EntityWithHealthPrototype::damaged_trigger_effect} and {@link EntityWithHealthPrototype::dying_trigger_effect | prototype:EntityWithHealthPrototype::dying_trigger_effect}. Unknown if it works with other properties that use {@link TriggerEffect | prototype:TriggerEffect}.
     */
    damage_type_filters?: DamageTypeFilters;
    /**
     * Must be greater than `0` and less than or equal to `1`.
     */
    probability?: float;
    repeat_count?: uint16;
    repeat_count_deviation?: uint16;
    show_in_tooltip?: boolean;
}
/**
 * A {@link TriggerEffect | prototype:TriggerEffect} with cooldown conditions, used to limit the frequency of trigger effects that would otherwise fire every single tick. If multiple cooldown conditions are defined, then all cooldowns must be satisfied before the effect can be triggered.
 */
interface TriggerEffectWithCooldown {
    /**
     * The travel distance between triggers that the triggerer must travel between effects. Negative values will mean there is no cooldown.
     */
    distance_cooldown?: double;
    effect: TriggerEffect;
    /**
     * The initial state of the distance cooldown. In other words, the distance the triggerer must travel before the first effect can be triggered. Useful for staggering multiple effects.
     */
    initial_distance_cooldown?: double;
    /**
     * The initial amount of time to wait before triggering the effect for the first time.
     */
    initial_time_cooldown?: MapTick;
    /**
     * The number of ticks that elapse between triggers.
     */
    time_cooldown?: MapTick;
}
/**
 * The abstract base of all {@link Triggers | prototype:Trigger}.
 */
interface TriggerItem {
    action_delivery?: TriggerDelivery | TriggerDelivery[];
    /**
     * Only prototypes with these collision masks are affected by the trigger item.
     */
    collision_mask?: CollisionMaskConnector;
    /**
     * Only prototypes with these flags are affected by the trigger item.
     */
    entity_flags?: EntityPrototypeFlags;
    /**
     * Only entities meeting the force condition are affected by the trigger item.
     */
    force?: ForceCondition;
    ignore_collision_condition?: boolean;
    /**
     * Must be greater than 0 and less than or equal to 1.
     */
    probability?: float;
    repeat_count?: uint32;
    /**
     * The trigger affects only prototypes with these masks.
     */
    trigger_target_mask?: TriggerTargetMask;
}
/**
 * An array of names of {@link TriggerTargetType | prototype:TriggerTargetType}. See {@link Design discussion: Trigger target type | https://forums.factorio.com/71657} and {@link Blacklist for prototypes turrets shouldn't attack | https://forums.factorio.com/86164}.
 */
type TriggerTargetMask = string[];
/**
 * The name of a {@link TrivialSmokePrototype | prototype:TrivialSmokePrototype}.
 * @example ```
"smoke-building"
```
 * @example ```
"nuclear-smoke"
```
 */
type TrivialSmokeID = string;
interface TurretAttackModifier extends BaseModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    /**
     * Modification value, which will be added to the current turret attack modifier upon researching.
     */
    modifier: double;
    /**
     * Name of the {@link EntityPrototype | prototype:EntityPrototype} that is affected. This also works for non-turrets such as tanks, however, the bonus does not appear in the entity's tooltips.
     */
    turret_id: EntityID;
    type: 'turret-attack';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface TurretBaseVisualisation {
    animation: Animation4Way;
    draw_when_frozen?: boolean;
    draw_when_has_ammo?: boolean;
    draw_when_has_energy?: boolean;
    draw_when_no_ammo?: boolean;
    draw_when_no_energy?: boolean;
    draw_when_not_frozen?: boolean;
    /**
     * If not defined, visualisation will be drawn in all states.
     */
    enabled_states?: TurretState[];
    render_layer?: RenderLayer;
    secondary_draw_order?: int8;
}
interface TurretGraphicsSet {
    base_visualisation?: TurretBaseVisualisation | TurretBaseVisualisation[];
    /**
     * Refer to {@link EntityPrototype::water_reflection | prototype:EntityPrototype::water_reflection}.
     */
    water_reflection?: WaterReflectionDefinition;
}
interface TurretSpecialEffect {
    /**
     * Only loaded if `type` is `"mask-by-circle"`.
     */
    attacking_falloff?: float;
    /**
     * Only loaded if `type` is `"mask-by-circle"`.
     */
    attacking_max_radius?: float;
    /**
     * Only loaded if `type` is `"mask-by-circle"`.
     */
    attacking_min_radius?: float;
    center?: TurretSpecialEffectCenter;
    /**
     * Only loaded if `type` is `"mask-by-circle"`.
     */
    falloff?: float;
    /**
     * Only loaded, and mandatory if `type` is `"mask-by-circle"`.
     */
    max_radius?: float;
    /**
     * Only loaded if `type` is `"mask-by-circle"`.
     */
    min_radius?: float;
    type: 'mask-by-circle';
}
/**
 * If this is loaded as a single Vector, it is used for all directions.
 */
type TurretSpecialEffectCenter = {
    default?: Vector;
    east?: Vector;
    north?: Vector;
    north_east?: Vector;
    north_west?: Vector;
    south?: Vector;
    south_east?: Vector;
    south_west?: Vector;
    west?: Vector;
} | Vector;
type TurretState = 'folded' | 'preparing' | 'prepared' | 'starting-attack' | 'attacking' | 'ending-attack' | 'rotate-for-folding' | 'folding';
interface UndergroundBeltStructure {
    back_patch?: Sprite4Way;
    direction_in?: Sprite4Way;
    direction_in_side_loading?: Sprite4Way;
    direction_out?: Sprite4Way;
    direction_out_side_loading?: Sprite4Way;
    front_patch?: Sprite4Way;
    frozen_patch_in?: Sprite4Way;
    frozen_patch_out?: Sprite4Way;
}
/**
 * Used by {@link UnitPrototype | prototype:UnitPrototype} and {@link SpiderUnitPrototype | prototype:SpiderUnitPrototype}.
 */
interface UnitAISettings {
    /**
     * If enabled, units that have nothing else to do will attempt to return to a spawner.
     */
    allow_try_return_to_spawner?: boolean;
    /**
     * If enabled, units that repeatedly fail to succeed at commands will be destroyed.
     */
    destroy_when_commands_fail?: boolean;
    /**
     * If enabled, units will try to separate themselves from nearby friendly units.
     */
    do_separation?: boolean;
    /**
     * If enabled, the unit is permitted to join attack groups.
     */
    join_attacks?: boolean;
    /**
     * Must be between -8 and 8.
     */
    path_resolution_modifier?: int8;
    /**
     * The amount of slots in a unit group this unit takes up. For example, a unit with `groupingSize` of 2 will count as 2 normal-sized units when filling up a unit group. Must be greater than 0.
     */
    size_in_group?: float;
    strafe_settings?: PrototypeStrafeSettings;
}
interface UnitAlternativeFrameSequence {
    attacking_animation_speed: float;
    /**
     * Indices of frames from the attack parameter animation.
     */
    attacking_frame_sequence: uint16[];
    back_to_walk_animation_speed: float;
    /**
     * Indices of frames from the attack parameter animation.
     */
    back_to_walk_frame_sequence: uint16[];
    cooldown_animation_speed: float;
    /**
     * Indices of frames from the attack parameter animation.
     */
    cooldown_frame_sequence: uint16[];
    prepared_animation_speed: float;
    /**
     * Indices of frames from the attack parameter animation.
     */
    prepared_frame_sequence: uint16[];
    /**
     * Indices of frames from the attack parameter animation.
     */
    warmup2_frame_sequence: uint16[];
    warmup_animation_speed: float;
    /**
     * Indices of frames from the attack parameter animation.
     */
    warmup_frame_sequence: uint16[];
}
interface UnitGroupSettings {
    /**
     * Maximum number of automatically created unit groups gathering for attack at any time.
     */
    max_gathering_unit_groups: uint32;
    max_group_gathering_time: uint32;
    /**
     * If a member falls behind more than this times the group radius, the group will slow down to max_group_slowdown_factor.
     */
    max_group_member_fallback_factor: double;
    /**
     * Limits for group radius (calculated by number of numbers).
     */
    max_group_radius: double;
    /**
     * When members of a group are behind, the entire group will slow down to at most this factor of its max speed.
     */
    max_group_slowdown_factor: double;
    /**
     * When a member gets ahead of its group, it will slow down to at most this factor of its speed.
     */
    max_member_slowdown_when_ahead: double;
    /**
     * When a member falls behind the group he can speedup up till this much of his regular speed.
     */
    max_member_speedup_when_behind: double;
    /**
     * Maximum size of an attack unit group. This only affects automatically-created unit groups; manual groups created through the API are unaffected.
     */
    max_unit_group_size: uint32;
    /**
     * After the gathering is finished the group can still wait for late members, but it doesn't accept new ones anymore.
     */
    max_wait_time_for_late_members: uint32;
    /**
     * If a member falls behind more than this time the group radius, it will be removed from the group.
     */
    member_disown_distance: double;
    /**
     * Pollution triggered group waiting time is a random time between min and max gathering time
     */
    min_group_gathering_time: uint32;
    min_group_radius: double;
    tick_tolerance_when_member_arrives: uint32;
}
/**
 * It can be specified as a table with named or numbered keys, but not a mix of both. If this is specified as a table with numbered keys then the first value is the unit and the second is the spawn points.
 */
type UnitSpawnDefinition = {
    /**
     * Array of evolution and probability info, with the following conditions:
     *
     * - The `evolution_factor` must be ascending from entry to entry.
     *
     * - The last entry's weight will be used when the `evolution_factor` is larger than the last entry.
     *
     * - Weights are linearly interpolated between entries.
     *
     * - Individual weights are scaled linearly so that the cumulative weight is `1`.
     */
    spawn_points: SpawnPoint[];
    unit: EntityID;
} | [
    EntityID,
    SpawnPoint[]
];
interface UnlockLogisticNetworkModifier extends BoolModifier {
    type: 'unlock-logistic-network';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface UnlockQualityModifier extends BaseModifier {
    quality: QualityID;
    type: 'unlock-quality';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface UnlockRecipeModifier extends BaseModifier {
    /**
     * Prototype name of the {@link RecipePrototype | prototype:RecipePrototype} that is unlocked upon researching.
     */
    recipe: RecipeID;
    type: 'unlock-recipe';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface UnlockRecipeTipTrigger {
    recipe: RecipeID;
    type: 'unlock-recipe';
}
interface UnlockSpaceLocationModifier extends BaseModifier {
    space_location: SpaceLocationID;
    type: 'unlock-space-location';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * Triggered when using E to confirm a GUI that allows to pick from a certain kind of prototype.
 */
interface UseConfirmTipTrigger extends CountBasedTipTrigger {
    type: 'use-confirm';
}
interface UseOnSelfCapsuleAction {
    attack_parameters: AttackParameters;
    type: 'use-on-self';
    /**
     * Whether using the capsule consumes an item from the stack.
     */
    uses_stack?: boolean;
}
interface UsePipetteTipTrigger extends CountBasedTipTrigger {
    type: 'use-pipette';
}
interface UseRailPlannerTipTrigger extends CountBasedTipTrigger {
    build_mode: BuildMode;
    type: 'use-rail-planner';
}
/**
 * Defines the mode of operation for a {@link ValvePrototype | prototype:ValvePrototype}.
 */
type ValveMode = /**
 * Fluid will flow if input level > output level.
 */
'one-way' | /**
 * Fluid will flow if input level > {@link ValvePrototype::threshold | prototype:ValvePrototype::threshold} and input level > output level.
 */
'overflow' | /**
 * Fluid will flow if output level < {@link ValvePrototype::threshold | prototype:ValvePrototype::threshold} and input level > output level.
 */
'top-up';
/**
 * Defines how are individual samples selected and played after each other.
 */
type VariableAmbientSoundCompositionMode = /**
 * Samples are selected randomly. The same sample cannot be repeated twice in a row.
 */
'randomized' | /**
 * Samples are selected in a repeating randomly selected sequence of a given length. The sequence is generated on each state transition. The same sample cannot be repeated twice in a row.
 */
'semi-randomized' | /**
 * Samples are selected in a repeating sequence in which each sample is played once.
 */
'shuffled' | /**
 * Samples are selected based on a sample currently playing in a different layer.
 */
'layer-controlled';
interface VariableAmbientSoundLayer {
    composition_mode: VariableAmbientSoundCompositionMode;
    /**
     * Name of a layer which controls this layer, a layer cannot control itself.
     *
     * Only loaded, and mandatory if `composition_mode` is `"layer-controlled"`.
     */
    control_layer?: string;
    /**
     * Defines a mapping between controlling layer's samples and this (controlled) layer's samples. The number of items in the mapping must be the same as the number of samples in the controlling layer. Item in the mapping with index N defines which samples of this layer can play when the sample N is playing in the controlling layer.
     *
     * Only loaded, and mandatory if `composition_mode` is `"layer-controlled"`.
     */
    control_layer_sample_mapping?: uint8[][];
    /**
     * If `true`, the last of {@link Sound::variations | prototype:Sound::variations} is played at the end of a sequence (if the sequence is long enough). The end sample counts towards the {@link VariableAmbientSoundLayerStateProperties::sequence_length | prototype:VariableAmbientSoundLayerStateProperties::sequence_length}.
     */
    has_end_sample?: boolean;
    /**
     * If `true`, the first of {@link Sound::variations | prototype:Sound::variations} is played at the start of a sequence. The start sample counts towards the {@link VariableAmbientSoundLayerStateProperties::sequence_length | prototype:VariableAmbientSoundLayerStateProperties::sequence_length}
     */
    has_start_sample?: boolean;
    /**
     * Name has to be unique across all layers.
     */
    name: string;
    /**
     * If greater than one, samples are composed in overlapping sub-layers, offset from each other.
     *
     * If greater than one, one of `sublayer_starting_offset` or `sublayer_offset` must be defined. Both cannot be defined together.
     *
     * Cannot be defined for layers with `"shuffled"` `composition_mode`.
     *
     * Cannot be zero.
     */
    number_of_sublayers?: uint8;
    /**
     * Explicitly defines sample lengths. The whole sample is played when this is not specified.
     *
     * Cannot be defined together with `sublayer_offset`.
     *
     * The minimum cannot be zero.
     */
    sample_length?: RandomRange;
    /**
     * Specifies offset between two sub-layers' samples.
     *
     * This implicitly dictates the sample lengths as two sub-layer offsets.
     *
     * Only loaded if `number_of_sublayers` is greater than one.
     *
     * Cannot be defined together with `sublayer_starting_offset`.
     *
     * The minimum of {@link RandomRange | prototype:RandomRange} variant cannot be zero.
     */
    sublayer_offset?: RandomRange | ProbabilityTable;
    /**
     * Specifies starting offset of the second sub-layer.
     *
     * Only loaded if `number_of_sublayers` is greater than one.
     *
     * Cannot be defined together with `sublayer_offset`.
     *
     * The minimum of {@link RandomRange | prototype:RandomRange} variant cannot be zero.
     */
    sublayer_starting_offset?: RandomRange | ProbabilityTable;
    /**
     * Cannot be empty.
     *
     * Samples within a layer are the {@link Sound::variations | prototype:Sound::variations}.
     *
     * Number of samples must be the same across all variants.
     *
     * Samples cannot have variable volume and all samples must have the same default volume.
     *
     * Samples are required to have sampling frequency of 44.1kHz. This is checked at runtime.
     */
    variants: Sound[];
}
/**
 * First property is the name of a layer.
 *
 * Second property is the sample index.
 */
type VariableAmbientSoundLayerSample = [
    string,
    uint32
];
interface VariableAmbientSoundLayerStateProperties {
    enabled?: boolean;
    /**
     * Pause before a layer finishes playing. The last repetition and consequently the layer being finished is not counted until the pause finishes.
     */
    end_pause?: RandomRange;
    /**
     * The number of times a layer repeats itself until it's considered finished. If it's not defined, the layer never finishes on its own. What counts as repetition depends on the {@link VariableAmbientSoundCompositionMode | prototype:VariableAmbientSoundCompositionMode}.
     *
     * Each sample played is counted as a repetition of `"randomized"` layer.
     *
     * Repetition of `"semi-randomized"` layer is counted when its sequence is finished.
     *
     * Repetition of `"shuffled"` layer is counted when all samples play once.
     *
     * Each sample played is counted as a repetition of `"layer-controlled"` layer.
     *
     * If `number_of_repetitions` of {@link VariableAmbientSoundLayer::control_layer | prototype:VariableAmbientSoundLayer::control_layer} of `"layer-controlled"` layer is smaller than `number_of_repetitions` of the controlled layer, `number_of_repetitions` of the control layer is used for the purposes of `pause_between_repetitions` and `end_pause`.
     *
     * Cannot be zero.
     */
    number_of_repetitions?: RandomRange | ProbabilityTable;
    /**
     * Pause between each repetition of a layer. The repetition is not counted until the pause finishes.
     */
    pause_between_repetitions?: RandomRange;
    /**
     * Pause between individual samples within a sequence.
     *
     * Cannot be defined for `"randomized"` layers without defining `sequence_length` as well. Alternatively, use `pause_between_repetitions` instead.
     *
     * Cannot be defined for layers with `sublayer_offset` defined.
     */
    pause_between_samples?: RandomRange;
    /**
     * Number of samples in a sequence.
     *
     * The minimum cannot be zero.
     *
     * Mandatory for layers with `"semi-randomized"` {@link VariableAmbientSoundCompositionMode | prototype:VariableAmbientSoundCompositionMode}.
     *
     * Applicable for layers with `"randomized"` {@link VariableAmbientSoundCompositionMode | prototype:VariableAmbientSoundCompositionMode}.
     *
     * Cannot be defined for layers with `"shuffled"` {@link VariableAmbientSoundCompositionMode | prototype:VariableAmbientSoundCompositionMode}.
     */
    sequence_length?: RandomRange;
    /**
     * A sample replaced by silence still counts as played for the purposes of sequence count, repetition count, pauses, etc.
     *
     * Must be in the `[0.0, 1.0]` interval.
     */
    silence_instead_of_sample_probability?: float;
    /**
     * Pause before a layer starts playing.
     */
    start_pause?: RandomRange;
    /**
     * Index of a layer's variant.
     *
     * Cannot be zero.
     */
    variant?: uint8;
}
interface VariableAmbientSoundNextStateConditions {
    /**
     * Specified sample must be playing in the specified layer.
     */
    layer_sample?: VariableAmbientSoundLayerSample;
    previous_state?: string;
    /**
     * Cannot be zero.
     */
    weight: uint32;
}
interface VariableAmbientSoundNextStateItem {
    /**
     * Transition to `state` is possible only if all conditions are met.
     */
    conditions: VariableAmbientSoundNextStateConditions;
    /**
     * Name of the state.
     */
    state: string;
}
/**
 * Defines how a transition to next state is triggered.
 */
type VariableAmbientSoundNextStateTrigger = /**
 * Next state is triggered when all specified layers finish playing.
 */
'layers-finished' | /**
 * Next state is triggered after a set time.
 */
'duration';
interface VariableAmbientSoundState {
    /**
     * Pause before a layer finishes playing. The layer being finished is not counted until the pause finishes.
     *
     * Optionally loaded for `intermezzo` states.
     */
    end_pause?: RandomRange;
    /**
     * Must contain as many items as there is layers in the variable track. The items themselves can be empty. The order of items corresponds to the order of layers as they appear in the prototype definition.
     *
     * Mandatory for `regular` and `final` states.
     *
     * Cannot be defined for `intermezzo` or `stop` states.
     */
    layers_properties?: VariableAmbientSoundLayerStateProperties[];
    /**
     * Name has to be unique across all states.
     */
    name: string;
    /**
     * Cannot be defined if `next_states` is defined.
     *
     * Doesn't need to be defined if there is only one state.
     */
    next_state?: string;
    /**
     * List of name of layers used to trigger state transition.
     *
     * Only loaded, and mandatory if `next_state_trigger` is `"layers-finished"`.
     */
    next_state_layers_finished_layers?: string[];
    /**
     * Mandatory if there is more than one state or if the only state transitions to itself.
     *
     * Can be defined for `regular` states only.
     */
    next_state_trigger?: VariableAmbientSoundNextStateTrigger;
    /**
     * Cannot be defined if `next_state` is defined.
     *
     * Cannot be defined if there is only one state.
     *
     * Cannot be empty.
     */
    next_states?: VariableAmbientSoundNextStateItem[];
    /**
     * Defines how many layers will be playing. Which layers will be playing is selected randomly.
     *
     * The minimum cannot be zero, the maximum cannot be greater than the number of layers.
     *
     * Cannot be defined if any of `layers_properties` define the `enabled` property.
     *
     * Cannot be defined for `intermezzo` or `stop` states.
     */
    number_of_enabled_layers?: RandomRange;
    /**
     * Pause before a layer starts playing.
     *
     * Optionally loaded for `intermezzo` states.
     */
    start_pause?: RandomRange;
    /**
     * Defines for how long this state will be active.
     *
     * Mandatory if `next_state_trigger` is `"duration"`.
     *
     * Optionally loaded for `intermezzo` states.
     */
    state_duration_seconds?: uint32;
    type?: VariableAmbientSoundStateType;
}
type VariableAmbientSoundStateType = 'regular' | /**
 * Only special intermezzo layer plays in this state, the rest is paused.
 */
'intermezzo' | /**
 * The track will stay in this state for the remainder of the track's duration.
 */
'final' | /**
 * Transitioning into this state stops the track.
 */
'stop';
interface VariableAmbientSoundVariableSound {
    /**
     * Number of audio signal samples (sampling frequency is 44.1kHz) defining a time grid. Music samples are aligned with this grid when queued.
     */
    alignment_samples?: uint32;
    intermezzo?: Sound;
    /**
     * Cannot be empty.
     */
    layers: VariableAmbientSoundLayer[];
    /**
     * Cannot be zero.
     */
    length_seconds: uint32;
    /**
     * The first state is used as the starting state and cannot be an intermezzo state.
     *
     * Cannot be empty.
     */
    states: VariableAmbientSoundState[];
}
/**
 * A vector is a two-element array or dictionary containing the x and y components. Positive x goes east, positive y goes south.
 * @example ```
shift = {0, 12}
```
 * @example ```
right = {1.0, 0.5}
```
 * @example ```
vector = {x = 2.3, y = 3.4}
```
 */
type Vector = {
    x: double;
    y: double;
} | [
    double,
    double
];
/**
 * If this is specified as a three-element array then the array items are x, y and z, in that order.
 */
type Vector3D = {
    x: float;
    y: float;
    z: float;
} | [
    float,
    float,
    float
];
type Vector4f = {
    w: float;
    x: float;
    y: float;
    z: float;
} | [
    float,
    float,
    float,
    float
];
interface VectorRotation {
    /**
     * The size of all `frames` must be the same.
     */
    frames: Vector[];
    render_layer?: RenderLayer;
}
interface VehicleLogisticsModifier extends BoolModifier {
    type: 'vehicle-logistics';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
type VerticalAlign = 'top' | 'center' | 'bottom';
/**
 * Root style: `"vertical_flow"`
 */
interface VerticalFlowStyleSpecification extends BaseStyleSpecification {
    type: 'vertical_flow_style';
    /**
     * Required on the root style.
     */
    vertical_spacing?: int32;
}
/**
 * Root style: `"vertical_scrollbar"`
 */
interface VerticalScrollBarStyleSpecification extends ScrollBarStyleSpecification {
    type: 'vertical_scrollbar_style';
}
/**
 * The name of a {@link VirtualSignalPrototype | prototype:VirtualSignalPrototype}.
 * @example ```
"signal-red"
```
 * @example ```
"signal-each"
```
 */
type VirtualSignalID = string;
interface VisualState {
    color?: Color;
    duration: uint8;
    name: string;
    next_active: string;
    next_inactive: string;
}
/**
 * Void energy sources provide unlimited free energy.
 * @example ```
energy_source = {type = "void"}
```
 */
interface VoidEnergySource extends BaseEnergySource {
    type: 'void';
}
interface WallPictures {
    corner_left_down?: SpriteVariations;
    corner_right_down?: SpriteVariations;
    ending_left?: SpriteVariations;
    ending_right?: SpriteVariations;
    filling?: SpriteVariations;
    gate_connection_patch?: Sprite4Way;
    single?: SpriteVariations;
    straight_horizontal?: SpriteVariations;
    straight_vertical?: SpriteVariations;
    t_up?: SpriteVariations;
    water_connection_patch?: Sprite4Way;
}
/**
 * Entity water reflection. {@link Currently only renders | https://forums.factorio.com/100703} for {@link EntityWithHealthPrototype | prototype:EntityWithHealthPrototype}.
 */
interface WaterReflectionDefinition {
    orientation_to_variation?: boolean;
    pictures?: SpriteVariations;
    rotate?: boolean;
}
interface WaterTileEffectParameters {
    /**
     * Affects animation scale for `"water"` `shader_variation`. Affects warp effect intensity for `"lava"` `shader_variation`. Affects depth contrast for `"wetland-water"` `shader_variation`. Affects thin film effect intensity for `"oil"` `shader_variation`.
     */
    animation_scale: float | [
        float,
        float
    ];
    /**
     * Affects distortion speed for `"water"` `shader_variation`. Affects panning/warping speed for all other `shader_variation`s.
     */
    animation_speed: float;
    /**
     * Affects dark threshold for `"water"` `shader_variation`. Affects brightness of the shoreline lava for `"lava"` `shader_variation`. Affects water depth for `"wetland-water"` `shader_variation`. Affects thin film effect noise scale for `"oil"` `shader_variation`.
     */
    dark_threshold: float | [
        float,
        float
    ];
    /**
     * If they are set to a tuple, the properties `animation_scale`, `dark_threshold`, `reflection_threshold` and `specular_threshold` are linearly interpolated between each of their two values based on the current zoom level expressed as a ratio between `near_zoom` and `far_zoom`. E.g. if current zoom level is equal to `far_zoom`, the second tuple value is picked.
     */
    far_zoom?: float;
    /**
     * Affects foam color for `"water"` `shader_variation`. Affects panning/warping vector for all other `shader_variation`s.
     *
     * Any alpha value set here is ignored and will always be `1` in the shader.
     */
    foam_color: Color;
    /**
     * Multiplies the rgb values of `foam_color` before they are passed to the shader.
     */
    foam_color_multiplier: float;
    /**
     * The image is split into 512x512 slices which are used as randomly chosen variations.
     *
     * Shader variant `"water"` must have 0 textures, `"lava"` and `"wetland-water"` must have 1 texture, and `"oil"` must have 2 textures.
     */
    image_textures?: EffectArrayTexture[];
    /**
     * Value 0 makes water appear as water in water mask, but does not occlude lights, and doesn't overwrite lightmap alpha drawn to pixel previously (by background layer of tile transition, or underwater sprite). Light emitted by water-like-tile (for example lava) will blend additively with previously rendered light. Value 1 makes water occlude lights, but won't be recognized as water in water mask used for masking decals by water.
     */
    lightmap_alpha?: float;
    /**
     * If they are set to a tuple, the properties `animation_scale`, `dark_threshold`, `reflection_threshold` and `specular_threshold` are linearly interpolated between each of their two values based on the current zoom level expressed as a ratio between `near_zoom` and `far_zoom`. E.g. if current zoom level is equal to `near_zoom`, the first tuple value is picked.
     */
    near_zoom?: float;
    /**
     * Shader variants `"water"` and `"wetland-water"` must have 1 texture, and `"lava"` and `"oil"` must have 2 textures.
     */
    noise_textures?: EffectTexture[];
    /**
     * Affects reflection threshold for `"water"` `shader_variation`. Affects distortion scale for `"lava"` `shader_variation`. Affects distortion tiling for `"wetland-water"` `shader_variation`. Affects distortion map scale for `"oil"` `shader_variation`.
     */
    reflection_threshold: float | [
        float,
        float
    ];
    shader_variation?: EffectVariation;
    /**
     * Affects specular lightness for `"water"` `shader_variation`. Affects panning/warping vector for all other `shader_variation`s.
     *
     * Any alpha value set here is ignored and will always be `1` in the shader.
     */
    specular_lightness: Color;
    /**
     * Affects specular threshold for `"water"` and `"wetland-water"` `shader_variation`s. Affects shoreline lava for `"lava"` `shader_variation`. Affects nothing for `"oil"` `shader_variation`.
     */
    specular_threshold: float | [
        float,
        float
    ];
    /**
     * Affects distortion speed for `"water"` `shader_variation`. Affects panning/warping speed for all other `shader_variation`s.
     */
    tick_scale: float;
}
/**
 * Weight of an object. The weight is stored as a fixed-size 64 bit integer, with 16 bits reserved for decimal precision, meaning the smallest value step is `1/2^16`.
 */
type Weight = double;
/**
 * Definition of a point where circuit network wires can be connected to an entity.
 */
interface WireConnectionPoint {
    shadow: WirePosition;
    wire: WirePosition;
}
/**
 * Used by {@link WireConnectionPoint | prototype:WireConnectionPoint}.
 */
interface WirePosition {
    copper?: Vector;
    green?: Vector;
    red?: Vector;
}
interface WorkerRobotBatteryModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'worker-robot-battery';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface WorkerRobotSpeedModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'worker-robot-speed';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
interface WorkerRobotStorageModifier extends SimpleModifier {
    /**
     * If set to `false`, use the icon from {@link UtilitySprites | prototype:UtilitySprites} for this technology effect icon.
     */
    infer_icon?: boolean;
    type: 'worker-robot-storage';
    /**
     * If `false`, do not draw the small "constant" icon over the technology effect icon.
     */
    use_icon_overlay_constant?: boolean;
}
/**
 * This type is used to produce sound from in-game entities when they are working/idle.
 * @example ```
-- refinery
working_sound =
{
  sound = {filename = "__base__/sound/oil-refinery.ogg"},
  idle_sound = {filename = "__base__/sound/idle1.ogg", volume = 0.6},
}
```
 * @example ```
-- roboport
working_sound =
{
  sound = {filename = "__base__/sound/roboport-working.ogg", volume = 0.6, audible_distance_modifier = 0.5},
  max_sounds_per_prototype = 3,
  probability = 1 / (5 * 60) -- average pause between the sound is 5 seconds
}
```
 */
type WorkingSound = {
    /**
     * Might not work with all entities that use working_sound.
     *
     * Unused when `persistent` is `true`.
     */
    activate_sound?: Sound;
    /**
     * Might not work with all entities that use working_sound.
     *
     * Unused when `persistent` is `true`.
     */
    deactivate_sound?: Sound;
    /**
     * If `true`, entities playing their extra sound don't count towards `max_sounds_per_prototype` limit. 'extra sound' refers to `idle_sound`, `activate_sound` or `deactivate_sound`.
     *
     * Unused when `persistent` is `true`.
     */
    extra_sounds_ignore_limit?: boolean;
    /**
     * The sound to be played when the entity is idle. Might not work with all entities that use working_sound.
     *
     * Unused when `persistent` is `true`.
     */
    idle_sound?: Sound;
    /**
     * If this property is defined, all properties inherited from MainSound (and not overridden here) are ignored.
     */
    main_sounds?: MainSound | MainSound[];
    /**
     * Sets a maximum limit on how many entities of the same prototype will play their working sound.
     *
     * Inactive entities without an `idle_sound` don't count towards this limit.
     *
     * Entities with their working sound fading out don't count towards this limit.
     *
     * Unused when `persistent` is `true`.
     */
    max_sounds_per_prototype?: uint8;
    /**
     * When `true`, working sounds for all entities of the same prototype are combined into one.
     */
    persistent?: boolean;
    /**
     * Unused when `persistent` is `true`.
     */
    sound_accents?: SoundAccent | SoundAccent[];
    use_doppler_shift?: boolean;
} | Sound;
/**
 * Used by crafting machines to display different graphics when the machine is running.
 */
interface WorkingVisualisation {
    align_to_waypoint?: boolean;
    always_draw?: boolean;
    animated_shift?: boolean;
    animation?: Animation;
    /**
     * Used by {@link CraftingMachinePrototype | prototype:CraftingMachinePrototype}. Has precedence over `apply_tint`.
     */
    apply_recipe_tint?: 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'none';
    /**
     * Used by {@link CraftingMachinePrototype | prototype:CraftingMachinePrototype} ("status" and "visual-state-color" only) and {@link MiningDrillPrototype | prototype:MiningDrillPrototype}.
     *
     * For "status" on CraftingMachine and MiningDrill, the colors are specified via {@link WorkingVisualisations::status_colors | prototype:WorkingVisualisations::status_colors}. For "resource-color", the colors are specified via {@link ResourceEntityPrototype::mining_visualisation_tint | prototype:ResourceEntityPrototype::mining_visualisation_tint}.
     */
    apply_tint?: 'resource-color' | 'input-fluid-base-color' | 'input-fluid-flow-color' | 'status' | 'none' | 'visual-state-color';
    /**
     * Whether the animations are always played at the same speed, not adjusted to the machine speed.
     */
    constant_speed?: boolean;
    /**
     * Only loaded if {@link WorkingVisualisations::states | prototype:WorkingVisualisations::states} is defined in the WorkingVisualisations that loads this.
     */
    draw_in_states?: string[];
    /**
     * Only loaded if {@link WorkingVisualisations::states | prototype:WorkingVisualisations::states} is defined in the WorkingVisualisations that loads this.
     */
    draw_when_state_filter_matches?: boolean;
    east_animation?: Animation;
    /**
     * If defined, animation in this visualisation layer will be used only as mask for fog effect and will not render in world.
     */
    east_fog_mask?: FogMaskShapeDefinition;
    east_position?: Vector;
    east_secondary_draw_order?: int8;
    effect?: 'flicker' | 'uranium-glow' | 'none';
    enabled_by_name?: boolean;
    enabled_in_animated_shift_during_transition?: boolean;
    enabled_in_animated_shift_during_waypoint_stop?: boolean;
    fadeout?: boolean;
    /**
     * Loaded only if at least one of north_fog_mask, east_fog_mask, south_fog_mask, west_fog_mask is not specified.
     *
     * If defined, animation in this visualisation layer will be used only as mask for fog effect and will not render in world.
     */
    fog_mask?: FogMaskShapeDefinition;
    frame_based_on_shift_animation_progress?: boolean;
    light?: LightDefinition;
    mining_drill_scorch_mark?: boolean;
    /**
     * Used by {@link MainSound::play_for_working_visualisations | prototype:MainSound::play_for_working_visualisations}, {@link SoundAccent::play_for_working_visualisation | prototype:SoundAccent::play_for_working_visualisation}, {@link FluidBox::enable_working_visualisations | prototype:FluidBox::enable_working_visualisations}, and {@link PipeConnectionDefinition::enable_working_visualisations | prototype:PipeConnectionDefinition::enable_working_visualisations}.
     */
    name?: string;
    north_animation?: Animation;
    /**
     * If defined, animation in this visualisation layer will be used only as mask for fog effect and will not render in world.
     */
    north_fog_mask?: FogMaskShapeDefinition;
    north_position?: Vector;
    north_secondary_draw_order?: int8;
    render_layer?: RenderLayer;
    /**
     * Only loaded, and mandatory if `mining_drill_scorch_mark` is `true`.
     */
    scorch_mark_fade_in_frames?: uint8;
    /**
     * Only loaded, and mandatory if `mining_drill_scorch_mark` is `true`. Cannot be larger than `scorch_mark_lifetime`.
     */
    scorch_mark_fade_out_duration?: uint16;
    /**
     * Only loaded, and mandatory if `mining_drill_scorch_mark` is `true`.
     */
    scorch_mark_lifetime?: uint16;
    /**
     * Used to determine render order for sprites with the same `render_layer` in the same position. Sprites with a higher `secondary_draw_order` are drawn on top.
     */
    secondary_draw_order?: int8;
    south_animation?: Animation;
    /**
     * If defined, animation in this visualisation layer will be used only as mask for fog effect and will not render in world.
     */
    south_fog_mask?: FogMaskShapeDefinition;
    south_position?: Vector;
    south_secondary_draw_order?: int8;
    synced_fadeout?: boolean;
    west_animation?: Animation;
    /**
     * If defined, animation in this visualisation layer will be used only as mask for fog effect and will not render in world.
     */
    west_fog_mask?: FogMaskShapeDefinition;
    west_position?: Vector;
    west_secondary_draw_order?: int8;
}
interface WorkingVisualisations {
    /**
     * Only loaded if `idle_animation` is defined.
     */
    always_draw_idle_animation?: boolean;
    animation?: Animation4Way;
    default_recipe_tint?: GlobalRecipeTints;
    /**
     * Idle animation must have the same frame count as animation.
     */
    idle_animation?: Animation4Way;
    recipe_not_set_tint?: GlobalRecipeTints;
    /**
     * Only loaded if `shift_animation_waypoints` is defined.
     */
    shift_animation_transition_duration?: uint16;
    /**
     * Only loaded if `shift_animation_waypoints` is defined.
     */
    shift_animation_waypoint_stop_duration?: uint16;
    /**
     * Only loaded if one of `shift_animation_waypoint_stop_duration` or `shift_animation_transition_duration` is not 0.
     */
    shift_animation_waypoints?: ShiftAnimationWaypoints;
    /**
     * At least 2 visual states must be defined or no states at all. At most 32 states may be defined.
     */
    states?: VisualState[];
    /**
     * Used by {@link WorkingVisualisation::apply_tint | prototype:WorkingVisualisation::apply_tint}.
     */
    status_colors?: StatusColors;
    /**
     * Used to display different animations when the machine is running, for example tinted based on the current recipe.
     */
    working_visualisations?: WorkingVisualisation[];
}
type WorldAmbientSoundDefinition = {
    average_pause_seconds?: double;
    entity_to_sound_ratio?: float;
    max_entity_count?: uint32;
    /**
     * Has to be less than or equal to `max_entity_count`.
     */
    min_entity_count?: uint32;
    radius?: double;
    sound?: Sound;
} | Sound;
/**
 * Format uses a dot as its decimal delimiter. Doubles are stored in the {@link double precision | https://en.wikipedia.org/wiki/Double-precision_floating-point_format} floating point format.
 *
 * May not be {@link NaN | https://en.wikipedia.org/wiki/NaN}.
 * @example ```
7.5
6
```
 */
type double = number;
/**
 * Format uses a dot as its decimal delimiter. Floats are stored in the {@link single precision | https://en.wikipedia.org/wiki/Single-precision_floating-point_format} floating point format.
 *
 * May not be {@link NaN | https://en.wikipedia.org/wiki/NaN}.
 * @example ```
7.5
6
```
 */
type float = number;
/**
 * 16 bit signed integer. Ranges from `-32 768` to `32 767`, or `[-2^15, 2^15-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `int16`.
 */
type int16 = number;
/**
 * 32 bit signed integer. Ranges from `-2 147 483 648` to `2 147 483 647`, or `[-2^31, 2^31-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `int32`.
 */
type int32 = number;
/**
 * 8 bit signed integer. Ranges from `-128` to `127`, or `[-2^7, 2^7-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `int8`.
 */
type int8 = number;
/**
 * A simple {@link Lua table | https://www.lua.org/pil/2.5.html}. An array is a table that uses continuous integer keys starting at `1`, while a dictionary can use numeric or string keys in any order or combination.
 *
 * Tables used by prototypes may be parsed via an internal class called "property tree". Errors that reference this class treat tables as 0-indexed. For example `Value must be a number in property tree at ROOT.technology.steel-plate-productivity.effects[0].change` refers to element 0 of the property tree array which in Lua is at index 1.
 */
type table = Table;
/**
 * 16 bit unsigned integer. Ranges from `0` to `65 535`, or `[0, 2^16-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `uint16`.
 */
type uint16 = number;
/**
 * 32 bit unsigned integer. Ranges from `0` to `4 294 967 295`, or `[0, 2^32-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `uint32`.
 */
type uint32 = number;
/**
 * 64 bit unsigned integer. Ranges from `0` to `18 446 744 073 709 551 615`, or `[0, 2^64-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `uint64`.
 */
type uint64 = number;
/**
 * 8 bit unsigned integer. Ranges from `0` to `255`, or `[0, 2^8-1]`.
 *
 * Decimal numbers are automatically truncated when used in place of `uint8`.
 */
type uint8 = number;

}