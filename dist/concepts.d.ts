// Factorio concept definitions
// Factorio API reference https://lua-api.factorio.com/latest/index.html
// Generated from JSON source https://lua-api.factorio.com/latest/runtime-api.json
// Definition source https://github.com/sguest/factorio-types
// Factorio version 2.1.28
// API version 6

declare namespace runtime {
interface AccumulatorBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    output_signal: SignalID;
    /**
     * Defaults to `true`.
     */
    read_charge?: boolean;
}
interface BaseAchievementPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'allowed-without-fight' | 'type';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type AchievementPrototypeFilter = BaseAchievementPrototypeFilter | AchievementPrototypeFilterType;
/**
 *
 * Applies to variant case `type`
 */
interface AchievementPrototypeFilterType extends BaseAchievementPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
/**
 * Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
 */
type ActiveMouseButtonFlags = Record<'left' | 'right' | 'middle' | 'button-4' | 'button-5' | 'button-6' | 'button-7' | 'button-8' | 'button-9', true>;
interface AddRecordData {
    /**
     * One of station or rail must be given.
     */
    station?: string;
    rail?: LuaEntity;
    /**
     * When `rail` is given, this can be provided to further narrow down direction from which that rail should be approached.
     */
    rail_direction?: defines.rail_direction;
    /**
     * Defaults to `false`.
     */
    temporary?: boolean;
    /**
     * Defaults to `false`.
     */
    created_by_interrupt?: boolean;
    /**
     * Defaults to `true`.
     */
    allows_unloading?: boolean;
    wait_conditions?: WaitCondition[];
    /**
     * If record position is not given, the record is appended.
     */
    index?: ScheduleRecordPosition;
}
interface AdvancedMapGenSettings {
    asteroids: AsteroidMapSettings;
    pollution: PollutionMapSettings;
    enemy_evolution: EnemyEvolutionMapSettings;
    enemy_expansion: EnemyExpansionMapSettings;
    difficulty_settings: DifficultySettings;
}
interface AgriculturalTowerBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    enable_harvesting_condition?: boolean;
    harvesting_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    enable_planting_condition?: boolean;
    planting_condition?: CircuitCondition;
}
interface Alert {
    /**
     * The tick this alert was created.
     */
    tick: MapTick;
    target?: LuaEntity;
    prototype?: LuaEntityPrototype;
    position?: MapPosition;
    /**
     * The SignalID used for a custom alert. Only present for custom alerts.
     */
    icon?: SignalID;
    /**
     * The message for a custom alert. Only present for custom alerts.
     */
    message?: LocalisedString;
}
interface AlertFilter {
    entity?: LuaEntity;
    prototype?: EntityID;
    position?: MapPosition;
    type?: defines.alert_type;
    surface?: SurfaceIdentification;
    icon?: SignalID;
    message?: LocalisedString;
}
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
 * An ammo category may be specified in one of two ways.
 */
type AmmoCategoryID = /**
 * By ammo category prototype.
 */
LuaAmmoCategoryPrototype | /**
 * By name of the ammo category prototype.
 */
string;
interface AmmoType {
    action?: TriggerItem[];
    target_type: TargetType;
    /**
     * When `true`, the gun will be able to shoot even when the target is out of range. Only applies when `target_type` is `position`. The gun will fire at the maximum range in the direction of the target position. Defaults to `false`.
     */
    clamp_position?: boolean;
    /**
     * Energy consumption of a single shot, if applicable. Defaults to `0`.
     */
    energy_consumption?: double;
    range_modifier?: double;
    cooldown_modifier?: double;
    consumption_modifier?: float;
    /**
     * The entity prototype filter names.
     */
    target_filter?: string[];
}
/**
 * Any basic type (string, number, boolean), table, or LuaObject.
 */
type Any = string | boolean | number | table | LuaObject;
/**
 * Any basic type (string, number, boolean) or table.
 */
type AnyBasic = string | boolean | number | table;
/**
 * Refers to tints defined in {@link TilePrototype::particle_tints | prototype:TilePrototype::particle_tints}.
 */
type ApplyTileTint = 'primary' | 'secondary';
interface ArithmeticCombinatorBlueprintControlBehavior {
    arithmetic_conditions: ArithmeticCombinatorParameters;
}
type ArithmeticCombinatorParameterOperation = '*' | '/' | '+' | '-' | '%' | '^' | '<<' | '>>' | 'AND' | 'OR' | 'XOR';
interface ArithmeticCombinatorParameters {
    /**
     * First signal to use in an operation. If not specified, the second argument will be the value of `first_constant`.
     */
    first_signal?: SignalID;
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    first_signal_networks?: CircuitNetworkSelection;
    /**
     * Constant to use as the first argument of the operation. Has no effect when `first_signal` is set. Defaults to `0`.
     */
    first_constant?: int32;
    /**
     * When not specified, defaults to `"*"`.
     */
    operation?: ArithmeticCombinatorParameterOperation;
    /**
     * Second signal to use in an operation. If not specified, the second argument will be the value of `second_constant`.
     */
    second_signal?: SignalID;
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    second_signal_networks?: CircuitNetworkSelection;
    /**
     * Constant to use as the second argument of the operation. Has no effect when `second_signal` is set. Defaults to `0`.
     */
    second_constant?: int32;
    /**
     * Specifies the signal to output.
     */
    output_signal?: SignalID;
}
interface ArtilleryTurretBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    read_ammo?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface AssemblingMachineBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    set_recipe?: boolean;
    /**
     * Defaults to `false`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `true`.
     */
    include_in_crafting?: boolean;
    /**
     * Defaults to `false`.
     */
    read_fuel?: boolean;
    /**
     * Defaults to `false`.
     */
    read_recipe_finished?: boolean;
    /**
     * Defaults to `false`.
     */
    read_ingredients?: boolean;
    /**
     * Defaults to `false`
     */
    read_working?: boolean;
    recipe_finished_signal?: SignalID;
    working_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface AsteroidChunk {
    /**
     * The name of the asteroid chunk prototype.
     */
    name: string;
    position: MapPosition;
    movement: Vector;
}
/**
 * An asteroid chunk prototype may be specified in one of two ways.
 */
type AsteroidChunkID = /**
 * The asteroid chunk prototype.
 */
LuaAsteroidChunkPrototype | /**
 * The prototype name.
 */
string;
interface AsteroidChunkPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'minable';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
interface AsteroidCollectorBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    circuit_set_filters?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    include_hands?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface AsteroidMapSettings {
    spawning_rate: double;
    max_ray_portals_expanded_per_tick: uint32;
}
interface AttackParameterFluid {
    /**
     * Name of the {@link LuaFluidPrototype | runtime:LuaFluidPrototype}.
     */
    type: string;
    /**
     * Multiplier applied to the damage of an attack.
     */
    damage_modifier: double;
}
interface BaseAttackParameters {
    /**
     * The type of AttackParameter.
     */
    type: 'projectile' | 'stream' | 'beam';
    /**
     * Maximum range of attack.
     */
    range: float;
    /**
     * Minimum range of attack. Used with flamethrower turrets to prevent self-immolation.
     */
    min_range: float;
    /**
     * Defines how the range is determined.
     */
    range_mode: RangeMode;
    /**
     * When searching for the nearest enemy to attack, `fire_penalty` is added to the enemy's distance if they are on fire.
     */
    fire_penalty: float;
    /**
     * When searching for an enemy to attack, a higher `rotate_penalty` will discourage targeting enemies that would take longer to turn to face.
     */
    rotate_penalty: float;
    /**
     * When searching for an enemy to attack, a higher `health_penalty` will discourage targeting enemies with high health ratio. A negative penalty will do the opposite.
     */
    health_penalty: float;
    /**
     * When searching for an enemy to attack, a higher `threatening_asteroid_penalty` will discourage targeting asteroids that pose a threat. A negative penalty will do the opposite.
     */
    threatening_asteroid_penalty: float;
    /**
     * If less than `range`, the entity will choose a random distance between `range` and `min_attack_distance` and attack from that distance. Used for spitters.
     */
    min_attack_distance: float;
    /**
     * The arc that the entity can attack in as a fraction of a circle. A value of `1` means the full 360 degrees.
     */
    turn_range: float;
    /**
     * Multiplier applied to the damage of an attack.
     */
    damage_modifier: float;
    /**
     * Multiplier applied to the ammo consumption of an attack.
     */
    ammo_consumption_modifier: float;
    /**
     * Minimum amount of ticks between shots. If this is less than `1`, multiple shots can be performed per tick.
     */
    cooldown: float;
    /**
     * Number of ticks it takes for the weapon to actually shoot after it has been ordered to do so.
     */
    warmup: uint32;
    movement_slow_down_factor: double;
    movement_slow_down_cooldown: float;
    ammo_type?: AmmoType;
    /**
     * List of the names of compatible {@link LuaAmmoCategoryPrototypes | runtime:LuaAmmoCategoryPrototype}.
     */
    ammo_categories?: string[];
}
type AttackParameters = BaseAttackParameters | AttackParametersProjectile | AttackParametersStream;
/**
 *
 * Applies to variant case `projectile`
 */
interface AttackParametersProjectile extends BaseAttackParameters {
    /**
     * The type of AttackParameter.
     */
    'type': 'projectile';
    'projectile_center': Vector;
    'projectile_creation_distance': float;
    'projectile_creation_parameters'?: CircularProjectileCreationSpecification;
    'projectile_orientation_offset': float;
    'shell_particle'?: CircularParticleCreationSpecification;
}
/**
 *
 * Applies to variant case `stream`
 */
interface AttackParametersStream extends BaseAttackParameters {
    /**
     * The type of AttackParameter.
     */
    'type': 'stream';
    'fluid_consumption': float;
    'fluids'?: AttackParameterFluid[];
    'gun_barrel_length': float;
    'gun_center_shift': GunShift4Way;
    'projectile_creation_parameters'?: CircularProjectileCreationSpecification;
}
interface AttackReactionItem {
    range: float;
    action?: TriggerItem;
    reaction_modifier: float;
    damage_type?: LuaDamagePrototype;
}
interface AutoplaceControl {
    /**
     * For things that are placed as spots such as ores and enemy bases, frequency is generally proportional to number of spots placed per unit area. For continuous features such as forests, frequency is how compressed the probability function is over distance, i.e. the inverse of 'scale'. When the {@link LuaAutoplaceControlPrototype | runtime:LuaAutoplaceControlPrototype} is of the category `"terrain"`, then scale is shown in the map generator GUI instead of frequency.
     */
    frequency: MapGenSize;
    /**
     * For things that are placed as spots, size is proportional to the area of each spot. For continuous features, size affects how much of the map is covered with the thing, and is called 'coverage' in the GUI.
     */
    size: MapGenSize;
    /**
     * Has different effects for different things, but generally affects the 'health' or density of a thing that is placed without affecting where it is placed. For trees, richness affects tree health.  For ores, richness multiplies the amount of ore at any given tile in a patch. Metadata about autoplace controls (such as whether or not 'richness' does anything for them) can be found in the {@link LuaAutoplaceControlPrototype | runtime:LuaAutoplaceControlPrototype} by looking up `prototypes.autoplace_control[(control prototype name)]`, e.g. `prototypes.autoplace_control["enemy-base"].richness` is false, because enemy base autoplacement doesn't use richness.
     */
    richness: MapGenSize;
}
interface AutoplaceSettings {
    /**
     * Whether missing autoplace names for this type should be default enabled. Always defined when reading autoplace settings.
     */
    treat_missing_as_default?: boolean;
    /**
     * Always defined when reading autoplace settings.
     */
    settings?: Record<string, AutoplaceControl>;
}
/**
 * Specifies how probability and richness are calculated when placing something on the map.
 */
interface AutoplaceSpecification {
    placement_density: uint32;
    /**
     * Control prototype name.
     */
    control?: string;
    probability_expression: NoiseExpressionSourceString;
    richness_expression?: NoiseExpressionSourceString;
    order: string;
    default_enabled: boolean;
    tile_restriction?: AutoplaceSpecificationRestriction[];
    force: string;
}
interface AutoplaceSpecificationRestriction {
    /**
     * Tile prototype name.
     */
    first?: string;
    /**
     * Second prototype name.
     */
    second?: string;
}
interface BeamTarget {
    /**
     * The target entity.
     */
    entity?: LuaEntity;
    /**
     * The target position.
     */
    position?: MapPosition;
}
type BeltConnectionType = 'input' | 'output';
/**
 * The representation of an entity inside of a blueprint.
 */
interface BaseBlueprintEntity {
    /**
     * The entity's unique identifier in the blueprint.
     */
    entity_number: uint32;
    /**
     * The prototype name of the entity.
     */
    name: string;
    /**
     * The position of the entity.
     */
    position: MapPosition;
    /**
     * The direction the entity is facing. Only present for entities that can face in different directions and when the entity is not facing north.
     */
    direction?: defines.direction;
    /**
     * Whether this entity is mirrored.
     */
    mirror?: boolean;
    /**
     * The prototype name of the entity's quality.
     */
    quality?: string;
    /**
     * The items that the entity will request when revived, if any.
     */
    items?: BlueprintInsertPlan[];
    /**
     * The entity tags of the entity, if there are any.
     */
    tags?: Tags;
    /**
     * Wires connected to this entity in the blueprint.
     */
    wires?: BlueprintWire[];
    /**
     * Used by entities with a burner energy source.
     */
    burner_fuel_inventory?: BlueprintInventoryWithFilters;
}
/**
 * The representation of an entity inside of a blueprint.
 */
type BlueprintEntity = BaseBlueprintEntity | BlueprintEntityAccumulator | BlueprintEntityAgriculturalTower | BlueprintEntityAmmoTurret | BlueprintEntityArithmeticCombinator | BlueprintEntityArtilleryTurret | BlueprintEntityArtilleryWagon | BlueprintEntityAssemblingMachine | BlueprintEntityAsteroidCollector | BlueprintEntityBoiler | BlueprintEntityCar | BlueprintEntityCargoLandingPad | BlueprintEntityCargoWagon | BlueprintEntityConstantCombinator | BlueprintEntityContainer | BlueprintEntityDeciderCombinator | BlueprintEntityDisplayPanel | BlueprintEntityElectricEnergyInterface | BlueprintEntityElectricTurret | BlueprintEntityFluidTurret | BlueprintEntityFluidWagon | BlueprintEntityFurnace | BlueprintEntityHeatInterface | BlueprintEntityHeatPipe | BlueprintEntityInfinityCargoWagon | BlueprintEntityInfinityContainer | BlueprintEntityInfinityPipe | BlueprintEntityInserter | BlueprintEntityLab | BlueprintEntityLamp | BlueprintEntityLandMine | BlueprintEntityLaneSplitter | BlueprintEntityLinkedBelt | BlueprintEntityLinkedContainer | BlueprintEntityLoader | BlueprintEntityLoader1x1 | BlueprintEntityLocomotive | BlueprintEntityLogisticContainer | BlueprintEntityMiningDrill | BlueprintEntityOffshorePump | BlueprintEntityPipe | BlueprintEntityPipeToGround | BlueprintEntityPowerSwitch | BlueprintEntityProgrammableSpeaker | BlueprintEntityProxyContainer | BlueprintEntityPump | BlueprintEntityRadar | BlueprintEntityRailChainSignal | BlueprintEntityRailSignal | BlueprintEntityReactor | BlueprintEntityRoboport | BlueprintEntityRocketSilo | BlueprintEntitySelectorCombinator | BlueprintEntitySpacePlatformHub | BlueprintEntitySpiderVehicle | BlueprintEntitySplitter | BlueprintEntityStorageTank | BlueprintEntityTrainStop | BlueprintEntityTransportBelt | BlueprintEntityTurret | BlueprintEntityUndergroundBelt | BlueprintEntityValve | BlueprintEntityWall;
/**
 *
 * Applies to variant case `accumulator`
 */
interface BlueprintEntityAccumulator extends BaseBlueprintEntity {
    'control_behavior'?: AccumulatorBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `agricultural-tower`
 */
interface BlueprintEntityAgriculturalTower extends BaseBlueprintEntity {
    'control_behavior'?: AgriculturalTowerBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `ammo-turret`
 */
interface BlueprintEntityAmmoTurret extends BaseBlueprintEntity {
    'control_behavior'?: TurretBlueprintControlBehavior;
    /**
     * Defaults to `false`.
     */
    'ignore-unprioritised'?: boolean;
    'priority-list'?: SlotFilter[];
}
/**
 *
 * Applies to variant case `arithmetic-combinator`
 */
interface BlueprintEntityArithmeticCombinator extends BaseBlueprintEntity {
    'control_behavior'?: ArithmeticCombinatorBlueprintControlBehavior;
    'player_description'?: string;
}
/**
 *
 * Applies to variant case `artillery-turret`
 */
interface BlueprintEntityArtilleryTurret extends BaseBlueprintEntity {
    /**
     * Defaults to `true`.
     */
    'artillery_auto_targeting'?: boolean;
    'control_behavior'?: ArtilleryTurretBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `artillery-wagon`
 */
interface BlueprintEntityArtilleryWagon extends BaseBlueprintEntity {
    /**
     * Defaults to `true`.
     */
    'artillery_auto_targeting'?: boolean;
    'color'?: Color;
    'copy_color_from_train_stop': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'orientation': RealOrientation;
    'stock_connections'?: BlueprintRollingStockConnection;
}
/**
 *
 * Applies to variant case `assembling-machine`
 */
interface BlueprintEntityAssemblingMachine extends BaseBlueprintEntity {
    'control_behavior'?: AssemblingMachineBlueprintControlBehavior;
    'recipe'?: string;
    'recipe_quality'?: string;
}
/**
 *
 * Applies to variant case `asteroid-collector`
 */
interface BlueprintEntityAsteroidCollector extends BaseBlueprintEntity {
    'chunk-filter'?: SlotFilter[];
    'control_behavior'?: AsteroidCollectorBlueprintControlBehavior;
    'result-inventory': BlueprintInventory;
}
/**
 *
 * Applies to variant case `boiler`
 */
interface BlueprintEntityBoiler extends BaseBlueprintEntity {
    'control_behavior'?: BoilerBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `car`
 */
interface BlueprintEntityCar extends BaseBlueprintEntity {
    'ammo_inventory': BlueprintInventoryWithFilters;
    'driver_is_main_gunner': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'orientation': RealOrientation;
    'request_filters': BlueprintLogisticSections;
    'selected_gun_index': ItemStackIndex;
    'trunk_inventory': BlueprintInventoryWithFilters;
}
/**
 *
 * Applies to variant case `cargo-landing-pad`
 */
interface BlueprintEntityCargoLandingPad extends BaseBlueprintEntity {
    'bar'?: uint32;
    'control_behavior'?: CargoLandingPadBlueprintControlBehavior;
    'request_filters': BlueprintLogisticSections;
}
/**
 *
 * Applies to variant case `cargo-wagon`
 */
interface BlueprintEntityCargoWagon extends BaseBlueprintEntity {
    'color'?: Color;
    'copy_color_from_train_stop': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'inventory': BlueprintInventoryWithFilters;
    'orientation': RealOrientation;
    'stock_connections'?: BlueprintRollingStockConnection;
}
/**
 *
 * Applies to variant case `constant-combinator`
 */
interface BlueprintEntityConstantCombinator extends BaseBlueprintEntity {
    'control_behavior'?: ConstantCombinatorBlueprintControlBehavior;
    'player_description'?: string;
}
/**
 *
 * Applies to variant case `container`
 */
interface BlueprintEntityContainer extends BaseBlueprintEntity {
    'bar'?: ItemStackIndex;
    'control_behavior'?: ContainerBlueprintControlBehavior;
    'filters'?: BlueprintItemFilter[];
}
/**
 *
 * Applies to variant case `decider-combinator`
 */
interface BlueprintEntityDeciderCombinator extends BaseBlueprintEntity {
    'control_behavior'?: DeciderCombinatorBlueprintControlBehavior;
    'player_description'?: string;
}
/**
 *
 * Applies to variant case `display-panel`
 */
interface BlueprintEntityDisplayPanel extends BaseBlueprintEntity {
    /**
     * Defaults to `false`.
     */
    'always_show'?: boolean;
    'control_behavior'?: DisplayPanelBlueprintControlBehavior;
    'icon'?: SignalID;
    /**
     * Defaults to `false`.
     */
    'show_in_chart'?: boolean;
    'text'?: string;
}
/**
 *
 * Applies to variant case `electric-energy-interface`
 */
interface BlueprintEntityElectricEnergyInterface extends BaseBlueprintEntity {
    'buffer_size': double;
    'power_production'?: double;
    'power_usage'?: double;
}
/**
 *
 * Applies to variant case `electric-turret`
 */
interface BlueprintEntityElectricTurret extends BaseBlueprintEntity {
    'control_behavior'?: TurretBlueprintControlBehavior;
    /**
     * Defaults to `false`.
     */
    'ignore-unprioritised'?: boolean;
    'priority-list'?: SlotFilter[];
}
/**
 *
 * Applies to variant case `fluid-turret`
 */
interface BlueprintEntityFluidTurret extends BaseBlueprintEntity {
    'control_behavior'?: TurretBlueprintControlBehavior;
    /**
     * Defaults to `false`.
     */
    'ignore-unprioritised'?: boolean;
    'priority-list'?: SlotFilter[];
}
/**
 *
 * Applies to variant case `fluid-wagon`
 */
interface BlueprintEntityFluidWagon extends BaseBlueprintEntity {
    'color'?: Color;
    'copy_color_from_train_stop': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'orientation': RealOrientation;
    'stock_connections'?: BlueprintRollingStockConnection;
}
/**
 *
 * Applies to variant case `furnace`
 */
interface BlueprintEntityFurnace extends BaseBlueprintEntity {
    'control_behavior'?: FurnaceBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `heat-interface`
 */
interface BlueprintEntityHeatInterface extends BaseBlueprintEntity {
    'mode'?: HeatSettingMode;
    'temperature'?: double;
}
/**
 *
 * Applies to variant case `heat-pipe`
 */
interface BlueprintEntityHeatPipe extends BaseBlueprintEntity {
    'control_behavior'?: HeatPipeBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `infinity-cargo-wagon`
 */
interface BlueprintEntityInfinityCargoWagon extends BaseBlueprintEntity {
    'color'?: Color;
    'copy_color_from_train_stop': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'infinity_settings': BlueprintInfinityInventorySettings;
    'inventory': BlueprintInventoryWithFilters;
    'orientation': RealOrientation;
    'stock_connections'?: BlueprintRollingStockConnection;
}
/**
 *
 * Applies to variant case `infinity-container`
 */
interface BlueprintEntityInfinityContainer extends BaseBlueprintEntity {
    'bar'?: ItemStackIndex;
    'control_behavior'?: LogisticContainerBlueprintControlBehavior;
    'filters'?: BlueprintItemFilter[];
    'infinity_settings': BlueprintInfinityInventorySettings;
    'override_logistic_mode'?: LogisticMode;
    'request_filters'?: BlueprintLogisticSections;
    'saved_request_filters'?: LogisticSections;
    'saved_request_from_buffers'?: boolean;
    'saved_set_requests'?: boolean;
    'saved_storage_filters'?: LogisticSections;
}
/**
 *
 * Applies to variant case `infinity-pipe`
 */
interface BlueprintEntityInfinityPipe extends BaseBlueprintEntity {
    'infinity_settings': InfinityPipeFilter;
}
/**
 *
 * Applies to variant case `inserter`
 */
interface BlueprintEntityInserter extends BaseBlueprintEntity {
    'control_behavior'?: InserterBlueprintControlBehavior;
    /**
     * Present if position is non-default.
     */
    'drop_position'?: Vector;
    /**
     * Defaults to `"whitelist"`.
     */
    'filter_mode'?: 'whitelist' | 'blacklist';
    'filters'?: BlueprintItemFilter[];
    'override_stack_size'?: uint8;
    /**
     * Present if position is non-default.
     */
    'pickup_position'?: Vector;
    'spoil_priority'?: BlueprintSpoilPriority;
    /**
     * Defaults to `false`.
     */
    'use_filters'?: boolean;
}
/**
 *
 * Applies to variant case `lab`
 */
interface BlueprintEntityLab extends BaseBlueprintEntity {
    'control_behavior'?: LabBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `lamp`
 */
interface BlueprintEntityLamp extends BaseBlueprintEntity {
    /**
     * Defaults to `false`.
     */
    'always_on'?: boolean;
    'color'?: Color;
    'control_behavior'?: LampBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `land-mine`
 */
interface BlueprintEntityLandMine extends BaseBlueprintEntity {
    'control_behavior'?: LandMineBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `lane-splitter`
 */
interface BlueprintEntityLaneSplitter extends BaseBlueprintEntity {
    'filter'?: ItemFilter;
    'input_priority'?: SplitterPriority;
    'output_priority'?: SplitterPriority;
}
/**
 *
 * Applies to variant case `linked-belt`
 */
interface BlueprintEntityLinkedBelt extends BaseBlueprintEntity {
    'belt_link'?: uint32;
    'type': BeltConnectionType;
}
/**
 *
 * Applies to variant case `linked-container`
 */
interface BlueprintEntityLinkedContainer extends BaseBlueprintEntity {
    'link_id': uint32;
}
/**
 *
 * Applies to variant case `loader`
 */
interface BlueprintEntityLoader extends BaseBlueprintEntity {
    'belt_stack_size_override'?: uint8;
    'control_behavior'?: LoaderBlueprintControlBehavior;
    /**
     * Defaults to `"none"`.
     */
    'filter_mode'?: PrototypeFilterMode;
    'filters'?: BlueprintItemFilter[];
    'type': BeltConnectionType;
}
/**
 *
 * Applies to variant case `loader-1x1`
 */
interface BlueprintEntityLoader1x1 extends BaseBlueprintEntity {
    'belt_stack_size_override'?: uint8;
    'control_behavior'?: LoaderBlueprintControlBehavior;
    /**
     * Defaults to `"none"`.
     */
    'filter_mode'?: PrototypeFilterMode;
    'filters'?: BlueprintItemFilter[];
    'type': BeltConnectionType;
}
/**
 *
 * Applies to variant case `locomotive`
 */
interface BlueprintEntityLocomotive extends BaseBlueprintEntity {
    'color'?: Color;
    'copy_color_from_train_stop': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'orientation': RealOrientation;
    'schedule'?: BlueprintSchedule;
    'stock_connections'?: BlueprintRollingStockConnection;
}
/**
 *
 * Applies to variant case `logistic-container`
 */
interface BlueprintEntityLogisticContainer extends BaseBlueprintEntity {
    'bar'?: ItemStackIndex;
    'control_behavior'?: LogisticContainerBlueprintControlBehavior;
    'filters'?: BlueprintItemFilter[];
    'request_filters': BlueprintLogisticSections;
}
/**
 *
 * Applies to variant case `mining-drill`
 */
interface BlueprintEntityMiningDrill extends BaseBlueprintEntity {
    'control_behavior'?: MiningDrillBlueprintControlBehavior;
    'filter'?: BlueprintMiningDrillFilter;
}
/**
 *
 * Applies to variant case `offshore-pump`
 */
interface BlueprintEntityOffshorePump extends BaseBlueprintEntity {
    'control_behavior'?: GenericOnOffBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `pipe`
 */
interface BlueprintEntityPipe extends BaseBlueprintEntity {
    'control_behavior'?: SingleFluidBoxBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `pipe-to-ground`
 */
interface BlueprintEntityPipeToGround extends BaseBlueprintEntity {
    'control_behavior'?: SingleFluidBoxBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `power-switch`
 */
interface BlueprintEntityPowerSwitch extends BaseBlueprintEntity {
    'control_behavior'?: GenericOnOffBlueprintControlBehavior;
    'switch_state'?: boolean;
}
/**
 *
 * Applies to variant case `programmable-speaker`
 */
interface BlueprintEntityProgrammableSpeaker extends BaseBlueprintEntity {
    'alert_parameters': ProgrammableSpeakerAlertParameters;
    'control_behavior'?: ProgrammableSpeakerBlueprintControlBehavior;
    'parameters': ProgrammableSpeakerParameters;
}
/**
 *
 * Applies to variant case `proxy-container`
 */
interface BlueprintEntityProxyContainer extends BaseBlueprintEntity {
    'control_behavior'?: ProxyContainerBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `pump`
 */
interface BlueprintEntityPump extends BaseBlueprintEntity {
    'control_behavior'?: PumpBlueprintControlBehavior;
    'fluid_filter'?: string;
}
/**
 *
 * Applies to variant case `radar`
 */
interface BlueprintEntityRadar extends BaseBlueprintEntity {
    'control_behavior'?: RadarBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `rail-chain-signal`
 */
interface BlueprintEntityRailChainSignal extends BaseBlueprintEntity {
    'control_behavior'?: RailSignalBaseBlueprintControlBehavior;
    /**
     * Defaults to `"ground"`.
     */
    'rail_layer'?: 'ground' | 'elevated';
}
/**
 *
 * Applies to variant case `rail-signal`
 */
interface BlueprintEntityRailSignal extends BaseBlueprintEntity {
    'control_behavior'?: RailSignalBaseBlueprintControlBehavior;
    /**
     * Defaults to `"ground"`.
     */
    'rail_layer'?: 'ground' | 'elevated';
}
/**
 *
 * Applies to variant case `reactor`
 */
interface BlueprintEntityReactor extends BaseBlueprintEntity {
    'control_behavior'?: ReactorBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `roboport`
 */
interface BlueprintEntityRoboport extends BaseBlueprintEntity {
    'control_behavior'?: RoboportBlueprintControlBehavior;
    'request_filters': BlueprintLogisticSections;
}
/**
 *
 * Applies to variant case `rocket-silo`
 */
interface BlueprintEntityRocketSilo extends BaseBlueprintEntity {
    'control_behavior'?: RocketSiloBlueprintControlBehavior;
    'launch_to_orbit_automatically'?: boolean;
    'recipe'?: string;
    'recipe_quality'?: string;
    'use_transitional_requests'?: boolean;
}
/**
 *
 * Applies to variant case `selector-combinator`
 */
interface BlueprintEntitySelectorCombinator extends BaseBlueprintEntity {
    'control_behavior'?: SelectorCombinatorParameters;
    'player_description'?: string;
}
/**
 *
 * Applies to variant case `space-platform-hub`
 */
interface BlueprintEntitySpacePlatformHub extends BaseBlueprintEntity {
    'bar'?: uint32;
    'control_behavior'?: SpacePlatformHubBlueprintControlBehavior;
    'providing_to_other_platforms'?: boolean;
    'request_filters': BlueprintLogisticSections;
    'request_missing_construction_materials': boolean;
}
/**
 *
 * Applies to variant case `spider-vehicle`
 */
interface BlueprintEntitySpiderVehicle extends BaseBlueprintEntity {
    'ammo_inventory': BlueprintInventoryWithFilters;
    'automatic_targeting_parameters': VehicleAutomaticTargetingParameters;
    'color'?: Color;
    'driver_is_main_gunner': boolean;
    'enable_logistics_while_moving': boolean;
    'grid'?: BlueprintEquipment[];
    'label'?: string;
    'request_filters': BlueprintLogisticSections;
    'selected_gun_index': ItemStackIndex;
    'trunk_inventory': BlueprintInventoryWithFilters;
}
/**
 *
 * Applies to variant case `splitter`
 */
interface BlueprintEntitySplitter extends BaseBlueprintEntity {
    'control_behavior'?: SplitterBlueprintControlBehavior;
    'filter'?: ItemFilter;
    'input_priority'?: SplitterPriority;
    'output_priority'?: SplitterPriority;
}
/**
 *
 * Applies to variant case `storage-tank`
 */
interface BlueprintEntityStorageTank extends BaseBlueprintEntity {
    'control_behavior'?: SingleFluidBoxBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `train-stop`
 */
interface BlueprintEntityTrainStop extends BaseBlueprintEntity {
    'color'?: Color;
    'control_behavior'?: TrainStopBlueprintControlBehavior;
    'manual_trains_limit'?: uint32;
    'priority'?: uint8;
    'station': string;
}
/**
 *
 * Applies to variant case `transport-belt`
 */
interface BlueprintEntityTransportBelt extends BaseBlueprintEntity {
    'control_behavior'?: TransportBeltBlueprintControlBehavior;
}
/**
 *
 * Applies to variant case `turret`
 */
interface BlueprintEntityTurret extends BaseBlueprintEntity {
    'control_behavior'?: TurretBlueprintControlBehavior;
    /**
     * Defaults to `false`.
     */
    'ignore-unprioritised'?: boolean;
    'priority-list'?: SlotFilter[];
}
/**
 *
 * Applies to variant case `underground-belt`
 */
interface BlueprintEntityUndergroundBelt extends BaseBlueprintEntity {
    'type': BeltConnectionType;
}
/**
 *
 * Applies to variant case `valve`
 */
interface BlueprintEntityValve extends BaseBlueprintEntity {
    'valve_threshold_override'?: float;
}
/**
 *
 * Applies to variant case `wall`
 */
interface BlueprintEntityWall extends BaseBlueprintEntity {
    'control_behavior'?: WallBlueprintControlBehavior;
}
interface BlueprintEquipment {
    equipment: EquipmentWithQualityID;
    position: EquipmentPosition;
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    power_production?: double;
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    power_usage?: double;
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    buffer_size?: double;
    /**
     * Only used for equipment of type `"generator-equipment"` that has a burner energy source.
     */
    burner_fuel_inventory?: BlueprintInventoryWithFilters;
}
interface BlueprintInfinityInventorySettings {
    filters?: InfinityInventoryFilter[];
    /**
     * Defaults to `false`.
     */
    remove_unfiltered_items?: boolean;
}
/**
 * Defines an item type that a blueprint entity will request.
 */
interface BlueprintInsertPlan {
    /**
     * The prototype name and quality of the item to request.
     */
    id: BlueprintItemIDAndQualityIDPair;
    /**
     * Describes the inventories to insert these items into.
     */
    items: ItemInventoryPositions;
}
type BlueprintInventory = table;
interface BlueprintInventoryWithFilters {
    bar?: ItemStackIndex;
    filters?: BlueprintItemFilter[];
}
interface BlueprintItemFilter {
    index: uint32;
    /**
     * The item.
     */
    name?: ItemID;
    /**
     * The quality.
     */
    quality?: QualityID;
    /**
     * The quality comparison type.
     */
    comparator?: ComparatorString;
}
/**
 * An item prototype with optional quality specification.
 */
interface BlueprintItemIDAndQualityIDPair {
    /**
     * Item prototype name.
     */
    name: string;
    /**
     * Quality prototype name. Defaults to "normal".
     */
    quality?: string;
}
interface BlueprintLogisticFilter {
    index: LogisticFilterIndex;
    /**
     * The type of the logistic filter.
     */
    type?: SignalIDType;
    /**
     * Name of the logistic filter.
     */
    name?: string;
    /**
     * The prototype name of the quality. `nil` for any quality.
     */
    quality?: string;
    /**
     * The comparator for quality. `nil` if any quality.
     */
    comparator?: ComparatorString;
    count: int32;
    max_count?: ItemCountType;
    /**
     * Defaults to `0`.
     */
    minimum_delivery_count?: ItemCountType;
    import_from?: string;
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    request_from?: RequestFromLocation;
}
interface BlueprintLogisticSections {
    sections?: LogisticSection[];
    /**
     * Defaults to `false`.
     */
    trash_not_requested?: boolean;
    /**
     * Defaults to `false`.
     */
    request_from_buffers?: boolean;
}
interface BlueprintMiningDrillFilter {
    filters?: SlotFilter[];
    /**
     * Defaults to `"whitelist"`.
     */
    mode?: 'whitelist' | 'blacklist';
}
interface BlueprintQualityID {
    /**
     * The name of the quality prototype. Defaults to `"normal"`.
     */
    name?: string;
}
interface BlueprintRollingStockConnection {
    /**
     * The entity_number of 'this' entity in the blueprint.
     */
    stock: uint32;
    /**
     * The entity_number of the front stock connection.
     */
    front?: uint32;
    /**
     * The entity_number of the back stock connection.
     */
    back?: uint32;
}
interface BlueprintSchedule {
    records?: BlueprintScheduleRecord[];
    group?: string;
    interrupts?: BlueprintScheduleInterrupt[];
}
interface BlueprintScheduleInterrupt {
    /**
     * Defaults to an empty string.
     */
    name?: string;
    conditions?: WaitCondition[];
    targets?: BlueprintScheduleRecord[];
    /**
     * Defaults to `false`.
     */
    inside_interrupt?: boolean;
}
interface BlueprintScheduleRecord {
    /**
     * Name of the station.
     */
    station?: string;
    wait_conditions?: WaitCondition[];
    temporary?: boolean;
    created_by_interrupt?: boolean;
    allows_unloading?: boolean;
}
interface BlueprintSignalIcon {
    /**
     * The icon to use.
     */
    signal: SignalID;
    /**
     * Index of the icon in the blueprint icons slots. An integer in the range [1, 4].
     */
    index: uint32;
}
type BlueprintSpoilPriority = 'fresh-first' | 'spoiled-first';
/**
 * Describes a single wire in the blueprint. The members of the tuple are, in order:
 *
 * - `source_entity_number`
 *
 * - `source_wire_connector_id`
 *
 * - `target_entity_number`
 *
 * - `target_wire_connector_id`
 */
type BlueprintWire = [
    uint32,
    defines.wire_connector_id,
    uint32,
    defines.wire_connector_id
];
interface BlueprintWireEnd {
    entity: BlueprintEntity;
    surface_index?: uint32;
    connector: defines.wire_connector_id;
}
interface BoilerBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    read_fuel?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface BonusUtilityConstants {
    artillery_range: string;
    worker_robots: string;
    character: string;
    follower_robots: string;
    research_speed: string;
    beacon_distribution: string;
    inserter: string;
    stack_inserter: string;
    bulk_inserter: string;
    turret_attack: string;
    mining_productivity: string;
    train_braking_force: string;
}
/**
 * Two positions, specifying the top-left and bottom-right corner of the box respectively. Like with {@link MapPosition | runtime:MapPosition}, the names of the members may be omitted. When read from the game, the third member `orientation` is present if it is non-zero.
 * @example ```
-- Explicit definition
{left_top = {x = -2, y = -3}, right_bottom = {x = 5, y = 8}}
```
 * @example ```
-- Shorthand
{{-2, -3}, {5, 8}}
```
 */
type BoundingBox = {
    left_top: MapPosition;
    right_bottom: MapPosition;
    orientation?: RealOrientation;
} | [
    MapPosition,
    MapPosition
];
interface BuildPreviewTintSet {
    buildable: Color;
    buildable_too_far: Color;
    ignorable: Color;
    not_buildable: Color;
}
interface BuildPreviewTints {
    entity: BuildPreviewTintSet;
    tile: BuildPreviewTintSet;
    entity_chart: BuildPreviewTintSet;
    tile_chart: BuildPreviewTintSet;
}
interface BaseCapsuleAction {
    type: 'throw' | 'equipment-remote' | 'use-on-self' | 'artillery-remote' | 'destroy-cliffs';
}
type CapsuleAction = BaseCapsuleAction | CapsuleActionArtilleryRemote | CapsuleActionDestroyCliffs | CapsuleActionEquipmentRemote | CapsuleActionThrow | CapsuleActionUseOnSelf;
/**
 *
 * Applies to variant case `artillery-remote`
 */
interface CapsuleActionArtilleryRemote extends BaseCapsuleAction {
    'type': 'artillery-remote';
    /**
     * Name of the {@link flare prototype | runtime:LuaEntityPrototype}.
     */
    'flare': string;
}
/**
 *
 * Applies to variant case `destroy-cliffs`
 */
interface CapsuleActionDestroyCliffs extends BaseCapsuleAction {
    'type': 'destroy-cliffs';
    'attack_parameters': AttackParameters;
    'radius': float;
    'timeout': uint32;
}
/**
 *
 * Applies to variant case `equipment-remote`
 */
interface CapsuleActionEquipmentRemote extends BaseCapsuleAction {
    'type': 'equipment-remote';
    /**
     * Name of the {@link LuaEquipmentPrototype | runtime:LuaEquipmentPrototype}.
     */
    'equipment': string;
}
/**
 *
 * Applies to variant case `throw`
 */
interface CapsuleActionThrow extends BaseCapsuleAction {
    'type': 'throw';
    'attack_parameters': AttackParameters;
    /**
     * Whether using the capsule consumes an item from the stack.
     */
    'uses_stack': boolean;
}
/**
 *
 * Applies to variant case `use-on-self`
 */
interface CapsuleActionUseOnSelf extends BaseCapsuleAction {
    'type': 'use-on-self';
    'attack_parameters': AttackParameters;
}
/**
 * The destination of a cargo pod.
 */
interface CargoDestination {
    /**
     * The type of destination.
     */
    type: defines.cargo_destination;
    /**
     * Only used if `type` is {@link station | runtime:defines.cargo_destination.station}. Must be entity of type `cargo-landing-pad` or `space-platform-hub`.
     */
    station?: LuaEntity;
    /**
     * Only used if `type` is {@link station | runtime:defines.cargo_destination.station}. Must be connected to the station and not reserved.
     */
    hatch?: LuaCargoHatch;
    /**
     * Only used if `type` is {@link station | runtime:defines.cargo_destination.station} or {@link surface | runtime:defines.cargo_destination.surface}. If true, items with {@link rocket_launch_products | prototype:ItemPrototype::rocket_launch_products} defined will be transformed into their products before starting descent. Defaults to `false`.
     */
    transform_launch_products?: boolean;
    /**
     * Only used if `type` is {@link surface | runtime:defines.cargo_destination.surface}.
     */
    surface?: SurfaceIdentification;
    /**
     * Only used if `type` is {@link surface | runtime:defines.cargo_destination.surface}. Determines the position on the surface to land near. If not provided, cargo pod will switch destination type from {@link surface | runtime:defines.cargo_destination.surface} to {@link station | runtime:defines.cargo_destination.station} before starting descent if there is a station available, and will land at {0, 0} if there is no station available.
     */
    position?: MapPosition;
    /**
     * Only used if `type` is {@link surface | runtime:defines.cargo_destination.surface} and `position` is specified. Determines whether to land at `position` exactly or at a random location nearby. Defaults to `false`.
     */
    land_at_exact_position?: boolean;
    /**
     * Only used if `type` is {@link space_platform | runtime:defines.cargo_destination.space_platform}. Only used for sending space platform starter packs to a platform that is waiting for a starter pack.
     */
    space_platform?: LuaSpacePlatform;
}
interface CargoHatchDefinition {
    busy_timeout_ticks: uint32;
    hatch_opening_ticks: uint32;
    cargo_unit_entity_to_spawn: EntityID;
    receiving_cargo_units: EntityID[];
}
interface CargoLandingPadBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    read_empty_slots?: boolean;
    empty_slots_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    set_requests?: boolean;
}
interface CargoStationParameters {
    prefer_packed_cargo_units: boolean;
    is_input_station: boolean;
    is_output_station: boolean;
    hatch_definitions: CargoHatchDefinition[];
}
/**
 * Either `icon`, `text`, or both must be provided.
 */
interface ChartTagSpec {
    position: MapPosition;
    icon?: SignalID;
    text?: string;
    last_user?: PlayerIdentification;
}
interface ChartUtilityConstants {
    copper_wire_color: Color;
    electric_power_pole_color: Color;
    enabled_switch_color: Color;
    disabled_switch_color: Color;
    electric_line_width: float;
    electric_line_minimum_absolute_width: float;
    red_wire_color: Color;
    green_wire_color: Color;
    circuit_network_member_color: Color;
    turret_range_color: Color;
    artillery_range_color: Color;
    default_friendly_color: Color;
    default_enemy_color: Color;
    default_enemy_territory_color: Color;
    rail_color: Color;
    elevated_rail_color: Color;
    rail_ramp_color: Color;
    entity_ghost_color: Color;
    tile_ghost_color: Color;
    vehicle_outer_color: Color;
    vehicle_outer_color_selected: Color;
    vehicle_inner_color: Color;
    vehicle_wagon_connection_color: Color;
    resource_outline_selection_color: Color;
    chart_train_stop_text_color: Color;
    chart_train_stop_disabled_text_color: Color;
    chart_train_stop_full_text_color: Color;
    red_signal_color: Color;
    green_signal_color: Color;
    blue_signal_color: Color;
    yellow_signal_color: Color;
    chart_deconstruct_tint: Color;
    chart_deconstruct_active_color: Color;
    /**
     * The strings are entity types.
     */
    default_friendly_color_by_type?: Record<string, Color>;
    /**
     * The strings are entity types.
     */
    default_color_by_type?: Record<string, Color>;
    explosion_visualization_duration: MapTick;
    train_path_color: Color;
    train_preview_path_outline_color: Color;
    train_current_path_outline_color: Color;
    chart_logistic_robot_color: Color;
    chart_construction_robot_color: Color;
    chart_mobile_construction_robot_color: Color;
    chart_personal_construction_robot_color: Color;
    chart_delivery_to_me_logistic_robot_color: Color;
    zoom_threshold_to_draw_spider_path: double;
    chart_player_circle_size: float;
    /**
     * Defaults to `1.0`.
     */
    custom_tag_scale?: float;
    /**
     * Defaults to `1.0`.
     */
    custom_tag_max_scale?: float;
    custom_tag_selected_overlay_tint?: Color;
    /**
     * Must be larger than 0. This number is multiplied by the crafting machine's {@link radius | runtime:LuaEntityPrototype::radius} to get the final recipe icon scale for the chart.
     */
    recipe_icon_scale: float;
}
/**
 * Coordinates of a chunk in a {@link LuaSurface | runtime:LuaSurface} where each integer `x`/`y` represents a different chunk. This uses the same format as {@link MapPosition | runtime:MapPosition}, meaning it can be specified either with or without explicit keys. A {@link MapPosition | runtime:MapPosition} can be translated to a ChunkPosition by dividing the `x`/`y` values by 32.
 */
type ChunkPosition = {
    x: int32;
    y: int32;
} | [
    int32,
    int32
];
/**
 * A {@link ChunkPosition | runtime:ChunkPosition} with an added bounding box for the area of the chunk.
 */
interface ChunkPositionAndArea {
    x: int32;
    y: int32;
    area: BoundingBox;
}
interface CircuitCondition {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    comparator?: ComparatorString;
    /**
     * Defaults to blank.
     */
    first_signal?: SignalID;
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    second_signal?: SignalID;
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    constant?: int32;
}
interface CircuitConditionDefinition {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    comparator?: ComparatorString;
    /**
     * Defaults to blank.
     */
    first_signal?: SignalID;
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    second_signal?: SignalID;
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    constant?: int32;
    /**
     * Whether the condition is currently fulfilled.
     */
    fulfilled?: boolean;
}
interface CircuitNetworkSelection {
    /**
     * Defaults to `true`.
     */
    red?: boolean;
    /**
     * Defaults to `true`.
     */
    green?: boolean;
}
interface CircularParticleCreationSpecification {
    /**
     * Name of the {@link LuaEntityPrototype | runtime:LuaEntityPrototype}.
     */
    name: string;
    direction: float;
    direction_deviation: float;
    speed: float;
    speed_deviation: float;
    starting_frame_speed: float;
    starting_frame_speed_deviation: float;
    height: float;
    height_deviation: float;
    vertical_speed: float;
    vertical_speed_deviation: float;
    center: Vector;
    creation_distance: double;
    creation_distance_orientation: double;
    use_source_position: boolean;
}
type CircularProjectileCreationSpecification = [
    RealOrientation,
    Vector
][];
type CliffOrientation = 'west-to-east' | 'north-to-south' | 'east-to-west' | 'south-to-north' | 'west-to-north' | 'north-to-east' | 'east-to-south' | 'south-to-west' | 'west-to-south' | 'north-to-west' | 'east-to-north' | 'south-to-east' | 'west-to-none' | 'none-to-east' | 'east-to-none' | 'none-to-west' | 'north-to-none' | 'none-to-south' | 'south-to-none' | 'none-to-north';
interface CliffPlacementSettings {
    /**
     * Name of the cliff prototype.
     */
    name: string;
    /**
     * Name of the autoplace control prototype.
     */
    control: string;
    /**
     * Elevation at which the first row of cliffs is placed. The default is `10`, and this cannot be set from the map generation GUI.
     */
    cliff_elevation_0: float;
    /**
     * Elevation difference between successive rows of cliffs. This is inversely proportional to 'frequency' in the map generation GUI. Specifically, when set from the GUI the value is `40 / frequency`.
     */
    cliff_elevation_interval: float;
    /**
     * Smoothing makes cliffs straighter on rough elevation but makes placement inaccurate. 0 is no smoothing, 1 is full smoothing. Values outside of 0-1 are possible for specific effects but not recommended.
     */
    cliff_smoothing: float;
    /**
     * Corresponds to 'continuity' in the GUI. This value is not used directly, but is used by the 'cliffiness' noise expression, which in combination with elevation and the two cliff elevation properties drives cliff placement (cliffs are placed when elevation crosses the elevation contours defined by `cliff_elevation_0` and `cliff_elevation_interval` when 'cliffiness' is greater than `0.5`). The default 'cliffiness' expression interprets this value such that larger values result in longer unbroken walls of cliffs, and smaller values (between `0` and `1`) result in larger gaps in cliff walls.
     */
    richness: MapGenSize;
}
interface CloudsEffectProperties {
    scale: float;
    clouds_movement_speed_multiplier: float;
    shape_warp_strength: float;
    shape_warp_weight: float;
    opacity_at_day: float;
    opacity_at_night: float;
    density_at_day: float;
    density_at_night: float;
    detail_factor_at_day: float;
    detail_factor_at_night: float;
    shape_factor: float;
    detail_exponent: float;
    detail_morph_duration: uint32;
}
/**
 * The name of a {@link LuaCollisionLayerPrototype | runtime:LuaCollisionLayerPrototype}.
 * @example ```
"is_lower_object"
```
 */
type CollisionLayerID = string;
/**
 * @example ```
-- Most common collision mask of buildings:
collision_mask = {layers = {item = true, meltable = true, object = true, player = true, water_tile = true, is_object = true, is_lower_object = true}}
```
 */
interface CollisionMask {
    /**
     * Every key in the dictionary is the name of one {@link layer | runtime:LuaCollisionLayerPrototype} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    layers: Record<string, true>;
    /**
     * Any two entities that both have this option enabled on their prototype and have an identical collision mask layers list will not collide. Other collision mask options are not included in the identical layer list check. This does mean that two different prototypes with the same collision mask layers and this option enabled will not collide. Defaults to `false`.
     */
    not_colliding_with_itself?: boolean;
    /**
     * Uses the prototypes position rather than its collision box when doing collision checks with tile prototypes. Allows the prototype to overlap colliding tiles up until its center point. This is only respected for character movement and cars driven by players. Defaults to `false`.
     */
    consider_tile_transitions?: boolean;
    /**
     * Any prototype with this collision option will only be checked for collision with other prototype's collision masks if they are a tile. Defaults to `false`.
     */
    colliding_with_tiles_only?: boolean;
}
/**
 * Red, green, blue and alpha values, all in range [0, 1] or all in range [0, 255] if any value is > 1. All values here are optional. Color channels default to `0`, the alpha channel defaults to `1`.
 *
 * Similar to {@link MapPosition | runtime:MapPosition}, Color allows the short-hand notation of passing an array of exactly 3 or 4 numbers. The game usually expects colors to be in pre-multiplied form (color channels are pre-multiplied by alpha).
 * @example ```
red1 = {r = 0.5, g = 0, b = 0, a = 0.5}  -- Half-opacity red
red2 = {r = 0.5, a = 0.5}                -- Same color as red1
black = {}                               -- All channels omitted: black
red1_short = {0.5, 0, 0, 0.5}            -- Same color as red1 in short-hand notation
```
 */
type Color = {
    r?: float;
    g?: float;
    b?: float;
    a?: float;
} | [
    float,
    float,
    float,
    float
];
interface ColorFilterData {
    name: string;
    localised_name: LocalisedString;
    matrix: float[];
}
interface ColorHintSpecification {
    text: string;
    text_color: Color;
}
/**
 * Does not return the value at runtime.
 */
type ColorLookupTable = nil;
/**
 * Same as {@link Color | runtime:Color}, but red, green, blue and alpha values can be any floating point number, without any special handling of the range [1, 255].
 */
type ColorModifier = {
    r?: float;
    g?: float;
    b?: float;
    a?: float;
} | [
    float,
    float,
    float,
    float
];
/**
 * Commands can be given to enemies and unit groups.
 */
interface BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    type: defines.command;
}
/**
 * Commands can be given to enemies and unit groups.
 */
type Command = BaseCommand | CommandAttack | CommandAttackArea | CommandBuildBase | CommandCompound | CommandFlee | CommandGoToLocation | CommandGroup | CommandStop | CommandWander;
/**
 *
 * Applies to variant case `defines.command.attack`
 */
interface CommandAttack extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.attack;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    'target': LuaEntity;
}
/**
 *
 * Applies to variant case `defines.command.attack_area`
 */
interface CommandAttackArea extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.attack_area;
    /**
     * Center of the attack area.
     */
    'destination': MapPosition;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * Radius of the attack area.
     */
    'radius': double;
}
/**
 *
 * Applies to variant case `defines.command.build_base`
 */
interface CommandBuildBase extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.build_base;
    /**
     * Where to build the base.
     */
    'destination': MapPosition;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
}
/**
 *
 * Applies to variant case `defines.command.compound`
 */
interface CommandCompound extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.compound;
    /**
     * The sub-commands.
     */
    'commands': Command[];
    /**
     * How the commands should be chained together.
     */
    'structure_type': defines.compound_command;
}
/**
 *
 * Applies to variant case `defines.command.flee`
 */
interface CommandFlee extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.flee;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * The entity to flee from
     */
    'from': LuaEntity;
}
/**
 *
 * Applies to variant case `defines.command.go_to_location`
 */
interface CommandGoToLocation extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.go_to_location;
    /**
     * The position to path to. Either this or `destination_entity` need to be specified. If both are, `destination_entity` is used.
     */
    'destination'?: MapPosition;
    /**
     * The entity to path to. Either this or `destination` need to be specified. If both are, `destination_entity` is used.
     */
    'destination_entity'?: LuaEntity;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * Flags that affect pathfinder behavior.
     */
    'pathfind_flags'?: PathfinderFlags;
    /**
     * How close the pathfinder needs to get to its destination (in tiles). Defaults to `3`.
     */
    'radius'?: double;
}
/**
 *
 * Applies to variant case `defines.command.group`
 */
interface CommandGroup extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.group;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * The group whose command to follow.
     */
    'group': LuaCommandable;
    /**
     * Whether the unit will use the group distraction or the commands distraction. Defaults to true.
     */
    'use_group_distraction'?: boolean;
}
/**
 *
 * Applies to variant case `defines.command.stop`
 */
interface CommandStop extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.stop;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * Ticks to wander before successfully completing the command. Default is max uint64, which means stop forever.
     */
    'ticks_to_wait'?: MapTick;
}
/**
 *
 * Applies to variant case `defines.command.wander`
 */
interface CommandWander extends BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    'type': defines.command.wander;
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    'distraction'?: defines.distraction;
    /**
     * Defaults to 10. Does not apply when `wander_in_group` is `true`.
     */
    'radius'?: double;
    /**
     * Ticks to wander before successfully completing the command. Default is max uint32, which means wander forever.
     */
    'ticks_to_wait'?: uint32;
    /**
     * When commanding a group, defines how the group will wander. When `true`, the units in the group will wander around inside the group's radius, just like gathering biters. When `false`, the units will wander as a group, ie they will all walk together in the same random direction. Default is true for groups. Passing true for a single unit is an error.
     */
    'wander_in_group'?: boolean;
}
/**
 * A string that specifies how the inputs should be compared.
 *
 * While the API accepts both versions for `"less/greater than or equal to"` and `"not equal"`, it'll always return `"≥"`, `"≤"` or `"≠"` respectively when reading them back.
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
interface CompiledLogisticFilter {
    index: LogisticFilterIndex;
    /**
     * The type of the logistic filter.
     */
    type?: SignalIDType;
    /**
     * Name of the logistic filter.
     */
    name?: string;
    /**
     * The prototype name of the quality. `nil` for any quality.
     */
    quality?: string;
    /**
     * The comparator for quality. `nil` if any quality.
     */
    comparator?: ComparatorString;
    count: int32;
    max_count?: ItemCountType;
    /**
     * Defaults to 0.
     */
    minimum_delivery_count?: ItemCountType;
    /**
     * From which sources items should be requested for space platforms.
     */
    request_from?: RequestFromLocation;
}
interface ConfigurationChangedData {
    /**
     * Old version of the map. Present only when loading map version other than the current version.
     */
    old_version?: string;
    /**
     * New version of the map. Present only when loading map version other than the current version.
     */
    new_version?: string;
    /**
     * Dictionary of mod changes. It is indexed by mod name.
     */
    mod_changes: Record<string, ModChangeData>;
    /**
     * `true` when mod startup settings have changed since the last time this save was loaded.
     */
    mod_startup_settings_changed: boolean;
    /**
     * `true` when mod prototype migrations have been applied since the last time this save was loaded.
     */
    migration_applied: boolean;
    /**
     * Dictionary of prototype changes due to {@link migrations | auxiliary:migrations}. The inner dictionary maps the old prototype name to the new prototype name. The new name will be an empty string if the prototype was removed. Entries are omitted if the old and new prototype name are the same.
     */
    migrations: LuaTable<IDType, Record<string, string>>;
}
interface ConstantCombinatorBlueprintControlBehavior {
    sections: LogisticSections;
    /**
     * Defaults to `true`.
     */
    is_on?: boolean;
}
interface ContainerBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    read_empty_slots?: boolean;
    empty_slots_signal?: SignalID;
}
interface CraftingQueueItem {
    /**
     * The index of the item in the crafting queue.
     */
    index: uint32;
    /**
     * The recipe being crafted.
     */
    recipe: string;
    /**
     * The amount of items being crafted.
     */
    count: uint32;
    /**
     * The item is a prerequisite for another item in the queue.
     */
    prerequisite: boolean;
}
interface CraterPlacementDefinition {
    minimum_segments_to_place: uint32;
    segment_probability: float;
    segments: CraterSegment[];
}
interface CraterSegment {
    orientation: float;
    offset: Vector;
}
type CursorBoxRenderType = /**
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
interface CustomCommandData {
    /**
     * The name of the command.
     */
    name: string;
    /**
     * The tick the command was used in.
     */
    tick: MapTick;
    /**
     * The player who issued the command, or `nil` if it was issued from the server console.
     */
    player_index?: uint32;
    /**
     * The parameter passed after the command, if there is one.
     */
    parameter?: string;
}
interface CustomEntityStatus {
    diode: defines.entity_status_diode;
    label: LocalisedString;
}
interface CustomTooltipField {
    name: LocalisedString;
    value: LocalisedString;
    quality_header: string;
    /**
     * Dictionary of quality name to localised string representing the value.
     */
    quality_values: Record<string, LocalisedString>;
    order: uint8;
    show_in_factoriopedia: boolean;
    show_in_tooltip: boolean;
}
interface CutsceneWaypoint {
    /**
     * Position to pan the camera to.
     */
    position?: MapPosition;
    /**
     * Entity or unit group to pan the camera to.
     */
    target?: LuaEntity | LuaCommandable;
    /**
     * How many ticks it will take to reach this waypoint from the previous one.
     */
    transition_time: uint32;
    /**
     * Time in ticks to wait before moving to the next waypoint.
     */
    time_to_wait: uint32;
    /**
     * Zoom level to be set when the waypoint is reached. When not specified, the previous waypoint's zoom is used.
     */
    zoom?: double;
}
/**
 * Used to specify what type of damage and how much damage something deals.
 */
interface DamageParameters {
    amount: float;
    type: string;
}
interface DamageTypeFilters {
    /**
     * Whether this is a whitelist or a blacklist of damage types. `true` means whitelist.
     */
    whitelist: boolean;
    /**
     * The damage types to filter for. The value in the dictionary is meaningless and exists just to allow for easy lookup.
     */
    types: Record<string, true>;
}
/**
 * A damage type prototype may be specified in one of two ways.
 */
type DamageTypeID = /**
 * The damage type prototype.
 */
LuaDamagePrototype | /**
 * The prototype name.
 */
string;
/**
 * Returns an empty table at runtime.
 */
type DaytimeColorLookupTable = '{}';
/**
 * The supported subset of {@link DebugAdapter Variable | https://microsoft.github.io/debug-adapter-protocol/specification#Types_Variable}
 */
interface DebugVariable {
    name: string;
    value: string;
    type?: string;
    variablesReference?: int32;
    namedVariables?: int32;
    indexedVariables?: int32;
    presentationHint?: DebugVariablePresentationHint;
}
/**
 * The supported subset of {@link DebugAdapter VariablePresentationHint | https://microsoft.github.io/debug-adapter-protocol/specification#Types_VariablePresentationHint}
 */
interface DebugVariablePresentationHint {
    /**
     * The only supported kind is "virtual".
     */
    kind?: 'virtual';
    /**
     * The only supported attribute is "readOnly".
     */
    attributes?: ('readOnly')[];
    lazy?: boolean;
}
interface DebugVariablesFilter {
    /**
     * The kind of filter applied to this request. Default "all".
     */
    filter?: 'indexed' | 'named' | 'all';
    /**
     * When `filter` is "indexed", the index to start at.
     */
    start?: int32;
    /**
     * When `filter` is "indexed", the size of the requested page.
     */
    count?: int32;
}
interface DeciderCombinatorBlueprintControlBehavior {
    decider_conditions: DeciderCombinatorParameters;
}
interface DeciderCombinatorCondition {
    /**
     * Defaults to blank
     */
    first_signal?: SignalID;
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    first_signal_networks?: CircuitNetworkSelection;
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    second_signal?: SignalID;
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    second_signal_networks?: CircuitNetworkSelection;
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    constant?: int32;
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    comparator?: ComparatorString;
    /**
     * Tells how this condition is compared with the preceding conditions in the corresponding `conditions` array. Defaults to `"or"`.
     */
    compare_type?: 'and' | 'or';
}
interface DeciderCombinatorOutput {
    /**
     * Specifies a signal to output.
     */
    signal: SignalID;
    /**
     * Defaults to `true`. When `false`, will output the value from `constant` for the given `output_signal`.
     */
    copy_count_from_input?: boolean;
    /**
     * The value to output when not copying input. Defaults to `1`.
     */
    constant?: int32;
    /**
     * Sets which input network to read the value of `signal` from if `copy_count_from_input` is `true`. Defaults to both.
     */
    networks?: CircuitNetworkSelection;
}
interface DeciderCombinatorParameters {
    /**
     * List of conditions.
     */
    conditions: DeciderCombinatorCondition[];
    /**
     * List of outputs.
     */
    outputs: DeciderCombinatorOutput[];
    /**
     * List of else-outputs.
     */
    else_outputs: DeciderCombinatorOutput[];
}
interface Decorative {
    /**
     * The name of the decorative prototype.
     */
    name: string;
    position: TilePosition;
    amount: uint8;
}
/**
 * A decorative prototype may be specified in one of two ways.
 */
type DecorativeID = /**
 * The decorative prototype.
 */
LuaDecorativePrototype | /**
 * The prototype name.
 */
string;
interface BaseDecorativePrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'decal' | 'autoplace' | 'collision-mask';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type DecorativePrototypeFilter = BaseDecorativePrototypeFilter | DecorativePrototypeFilterCollisionMask;
/**
 *
 * Applies to variant case `collision-mask`
 */
interface DecorativePrototypeFilterCollisionMask extends BaseDecorativePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'collision-mask';
    /**
     * Name of one {@link layer | runtime:LuaCollisionLayerPrototype} or a full collision mask.
     */
    'mask': CollisionLayerID | CollisionMask;
    /**
     * How to filter.
     */
    'mask_mode': 'collides' | 'layers-equals' | 'contains-any' | 'contains-all';
}
interface DecorativeResult {
    position: TilePosition;
    decorative: LuaDecorativePrototype;
    amount: uint32;
}
interface DetailedItemOnLine {
    stack: LuaItemStack;
    /**
     * Linear position of this stack on this line.
     */
    position: float;
    /**
     * Unique identifier of this item while it is on transport lines.
     */
    unique_id: uint32;
}
interface DeviatedValue {
    value: float;
    deviation: float;
}
/**
 * Technology difficulty settings. Updating any of the attributes will immediately take effect in the game engine.
 */
interface DifficultySettings {
    /**
     * A value in range [0.01, 100].
     */
    spoil_time_modifier: double;
    /**
     * A value in range [0.001, 100000].
     */
    technology_price_multiplier: double;
}
interface DisplayPanelBlueprintControlBehavior {
    parameters?: DisplayPanelMessageDefinition[];
}
interface DisplayPanelMessageDefinition {
    /**
     * The message to show.
     */
    text: string;
    /**
     * The icon to show alongside the message.
     */
    icon: SignalID;
    /**
     * The circuit condition under which to show the message.
     */
    condition: CircuitConditionDefinition;
}
interface DisplayResolution {
    width: uint32;
    height: uint32;
}
interface DragTarget {
    target_entity: LuaEntity;
    /**
     * Identifier of the wire connector from which the wire is being dragged.
     */
    wire_connector_id: defines.wire_connector_id;
}
interface EditorUtilityConstants {
    clone_editor_copy_source_color: Color;
    clone_editor_copy_destination_allowed_color: Color;
    clone_editor_copy_destination_not_allowed_color: Color;
    clone_editor_brush_source_color: Color;
    clone_editor_brush_destination_color: Color;
    clone_editor_brush_cursor_preview_tint: Color;
    clone_editor_brush_world_preview_tint: Color;
    script_editor_select_area_color: Color;
    script_editor_drag_area_color: Color;
    force_editor_select_area_color: Color;
    cliff_editor_remove_cliffs_color: Color;
    tile_editor_selection_preview_tint: Color;
    tile_editor_area_selection_color: Color;
    decorative_editor_selection_preview_tint: Color;
    tile_editor_selection_preview_radius: uint8;
    decorative_editor_selection_preview_radius: uint8;
}
/**
 * @example ```
-- These are the effects of the vanilla Speed Module 3
{speed = 0.5, consumption = 0.7, quality = -0.025}
```
 */
interface Effect {
    consumption?: EffectValue;
    speed?: EffectValue;
    productivity?: EffectValue;
    pollution?: EffectValue;
    quality?: EffectValue;
}
interface EffectReceiver {
    base_effect: Effect;
    uses_module_effects: boolean;
    uses_beacon_effects: boolean;
    /**
     * Controls whether {@link LuaSurface::global_effect | runtime:LuaSurface::global_effect} affects this receiver.
     */
    uses_surface_effects: boolean;
    /**
     * Controls whether {@link LuaEntity::local_effect | runtime:LuaEntity::local_effect} affects this receiver.
     */
    uses_local_effects: boolean;
    consumption_limits: EffectValueRange;
    speed_limits: EffectValueRange;
    productivity_limits: EffectValueRange;
    pollution_limits: EffectValueRange;
    quality_limits: EffectValueRange;
}
/**
 * Precision is ignored beyond four decimals - `0.56789` results in `0.5678` and means 56.78% etc. Values can range from `-1000.0000` to `1000.0000`.
 */
type EffectValue = float;
interface EffectValueRange {
    low: EffectValue;
    high: EffectValue;
}
/**
 * An item thrown overboard on a space platform.
 */
interface EjectedItem {
    item: ItemIDAndQualityIDPair;
    position: MapPosition;
    movement: Vector;
    platform_speed_at_creation: double;
    creation_tick: MapTick;
    expiration_tick: MapTick;
}
interface ElemID {
    type: ElemType;
    /**
     * Name of a prototype as defined by `type`.
     */
    name: string;
    /**
     * Name of a quality prototype if `type` uses quality.
     */
    quality?: string;
    /**
     * Only loaded, and mandatory if `type` is `"signal"`.
     */
    signal_type?: SignalIDType;
}
/**
 * A {@link string | runtime:string} specifying a type for {@link choose elem buttons | runtime:LuaGuiElement::elem_type}. It's also used by {@link ElemID | runtime:ElemID} for {@link LuaGuiElement::elem_tooltip | runtime:LuaGuiElement::elem_tooltip}.
 */
type ElemType = 'achievement' | 'decorative' | 'entity' | 'equipment' | 'fluid' | 'item' | 'item-group' | 'recipe' | 'signal' | 'technology' | 'tile' | 'asteroid-chunk' | 'space-location' | 'item-with-quality' | 'entity-with-quality' | 'recipe-with-quality' | 'equipment-with-quality' | 'ammo-category' | 'airborne-pollutant' | 'quality' | 'shortcut' | 'space-connection' | 'surface' | 'virtual-signal';
interface EmptySlotInfo {
    /**
     * The icon to use.
     */
    sprite?: SpritePath;
    /**
     * The tooltip caption to use.
     */
    caption?: LocalisedString;
    /**
     * The tooltip text to use.
     */
    text?: LocalisedString;
}
/**
 * These values represent a percentual increase in evolution. This means a value of `0.1` would increase evolution by 10%.
 */
interface EnemyEvolutionMapSettings {
    /**
     * Whether enemy evolution is enabled at all.
     */
    enabled: boolean;
    /**
     * The amount evolution naturally progresses by every second. Defaults to `0.000004`.
     */
    time_factor: double;
    /**
     * The amount evolution progresses for every destroyed spawner. Defaults to `0.002`.
     */
    destroy_factor: double;
    /**
     * The amount evolution progresses for every unit of pollution. Defaults to `0.0000009`.
     */
    pollution_factor: double;
}
/**
 * Candidate chunks are given scores to determine which one of them should be expanded into. This score takes into account various settings noted below. The iteration is over a square region centered around the chunk for which the calculation is done, and includes the central chunk as well. Distances are calculated as {@link Euclidean distance | https://en.wikipedia.org/wiki/Euclidean_distance}.
 *
 * The pseudocode algorithm to determine a chunk's score is as follows:
 *
 * ```
 * player = 0
 * for neighbour in all chunks within enemy_building_influence_radius from chunk :
 *   if neighbour has player buildings :
 *     player += neighbouring_chunk_coefficient ^ distance(chunk, neighbour)
 *       * building_coefficient
 * base = 0
 * for neighbour in all chunks within friendly_base_influence_radius from chunk :
 *   if neighbour has enemy bases :
 *     base += neighbouring_base_chunk_coefficient ^ distance(chunk, neighbour)
 *       * other_base_coefficient
 * score(chunk) = 1 / (1 + player + base)
 * ```
 */
interface EnemyExpansionMapSettings {
    /**
     * Whether enemy expansion is enabled at all.
     */
    enabled: boolean;
    /**
     * Distance in chunks from the furthest base around to prevent expansions from reaching too far into the player's territory. Defaults to `5`.
     */
    max_expansion_distance: uint32;
    /**
     * Distance in chunks from the furthest base around to prevent expansions from being too close to existing bases. Defaults to `3`.
     */
    min_expansion_distance: uint32;
    /**
     * Defaults to `6`.
     */
    friendly_base_influence_radius: uint32;
    /**
     * Defaults to `3`.
     */
    enemy_building_influence_radius: uint32;
    /**
     * Defaults to `0.5`.
     */
    building_coefficient: double;
    /**
     * Defaults to `3.0`.
     */
    other_base_coefficient: double;
    /**
     * Defaults to `0.5`.
     */
    neighbouring_chunk_coefficient: double;
    /**
     * Defaults to `0.5`.
     */
    neighbouring_base_chunk_coefficient: double;
    /**
     * A chunk has to have at most this high of a percentage of unbuildable tiles for it to be considered a candidate to avoid chunks full of water as candidates. Defaults to `0.8`, or 80%.
     */
    max_colliding_tiles_coefficient: double;
    /**
     * The minimum size of a biter group that goes to build a new base. This is multiplied by the evolution factor. Defaults to `5`.
     */
    settler_group_min_size: uint32;
    /**
     * The maximum size of a biter group that goes to build a new base. This is multiplied by the evolution factor. Defaults to `10`.
     */
    settler_group_max_size: uint32;
    /**
     * The minimum time between expansions in ticks. The actual cooldown is adjusted to the current evolution levels. Defaults to `10*3 600=36 000` ticks.
     */
    min_expansion_cooldown: uint32;
    /**
     * The maximum time between expansions in ticks. The actual cooldown is adjusted to the current evolution levels. Defaults to `60*3 600=216 000` ticks.
     */
    max_expansion_cooldown: uint32;
    /**
     * Cooldown in ticks for dispatching units when building bases. Defaults to `60*30=1 800` ticks.
     */
    build_base_unit_dispatch_cooldown: uint32;
}
interface EnemySpawnerAbsorption {
    absolute: double;
    proportional: double;
}
interface EnergyAndCapacityPair {
    /**
     * Total energy stored inside of matching accumulators
     */
    energy: double;
    /**
     * Total capacity of matching accumulators
     */
    capacity: double;
}
/**
 * An entity prototype may be specified in one of three ways.
 */
type EntityID = /**
 * The entity prototype.
 */
LuaEntityPrototype | /**
 * The entity.
 */
LuaEntity | /**
 * The prototype name.
 */
string;
/**
 * An entity prototype with optional quality specification.
 */
interface EntityIDAndQualityIDPair {
    /**
     * Entity prototype.
     */
    name: EntityID;
    /**
     * Quality prototype. Normal quality will be used if not specified.
     */
    quality?: QualityID;
}
interface EntityIDFilter {
    /**
     * The entity name.
     */
    name: string;
    /**
     * The name of the quality.
     */
    quality?: string;
    /**
     * The quality comparison type.
     */
    comparator?: ComparatorString;
}
interface BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'flying-robot' | 'robot-with-logistics-interface' | 'rail' | 'ghost' | 'explosion' | 'vehicle' | 'crafting-machine' | 'rolling-stock' | 'turret' | 'transport-belt-connectable' | 'wall-connectable' | 'buildable' | 'placable-in-editor' | 'clonable' | 'selectable' | 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'entity-with-health' | 'building' | 'fast-replaceable' | 'uses-direction' | 'minable' | 'circuit-connectable' | 'autoplace' | 'blueprintable' | 'item-to-place' | 'name' | 'type' | 'collision-mask' | 'flag' | 'selection-priority' | 'emissions-per-second' | 'crafting-category';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type EntityPrototypeFilter = BaseEntityPrototypeFilter | EntityPrototypeFilterCollisionMask | EntityPrototypeFilterCraftingCategory | EntityPrototypeFilterEmissionsPerSecond | EntityPrototypeFilterFlag | EntityPrototypeFilterName | EntityPrototypeFilterSelectionPriority | EntityPrototypeFilterType;
/**
 * Usage example:
 *
 * ```
 * prototypes.get_entity_filtered({{filter = "collision-mask", mask = "player", mask_mode = "collides"}})
 * ```
 * Applies to variant case `collision-mask`
 */
interface EntityPrototypeFilterCollisionMask extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'collision-mask';
    /**
     * Name of one {@link layer | runtime:LuaCollisionLayerPrototype} or a full collision mask.
     */
    'mask': CollisionLayerID | CollisionMask;
    'mask_mode': 'collides' | 'layers-equals' | 'contains-any' | 'contains-all';
}
/**
 *
 * Applies to variant case `crafting-category`
 */
interface EntityPrototypeFilterCraftingCategory extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'crafting-category';
    /**
     * Matches if the prototype is for a crafting machine with this {@link crafting category | runtime:LuaEntityPrototype::crafting_categories}.
     */
    'crafting_category': string;
}
/**
 *
 * Applies to variant case `emissions-per-second`
 */
interface EntityPrototypeFilterEmissionsPerSecond extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'emissions-per-second';
    'comparison': ComparatorString;
    /**
     * The name of a pollutant type to check.
     */
    'pollutant': string;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 * Usage example:
 *
 * ```
 * prototypes.get_entity_filtered({{filter = "flag", flag = "placeable-player"}, {filter = "flag", flag = "placeable-enemy", mode = "and"}})
 * ```
 * Applies to variant case `flag`
 */
interface EntityPrototypeFilterFlag extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'flag';
    'flag': EntityPrototypeFlag;
}
/**
 * For use within nested filters such as the `place-result` filter of array{@link [ItemPrototypeFilter | runtime:ItemPrototypeFilter}].
 *
 * To get a specific prototype by name, see {@link LuaPrototypes::entity | runtime:LuaPrototypes::entity}.
 * Applies to variant case `name`
 */
interface EntityPrototypeFilterName extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name, or list of acceptable names.
     */
    'name': string | string[];
}
/**
 *
 * Applies to variant case `selection-priority`
 */
interface EntityPrototypeFilterSelectionPriority extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'selection-priority';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint8;
}
/**
 * Usage example:
 * ```
 * prototypes.get_entity_filtered({{filter = "type", type = "unit"}})
 * ```
 * Applies to variant case `type`
 */
interface EntityPrototypeFilterType extends BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
/**
 * A {@link string | runtime:string} specifying an entity prototype flag.
 */
type EntityPrototypeFlag = /**
 * Prevents the entity from being rotated before or after placement.
 */
'not-rotatable' | /**
 * Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
 */
'placeable-neutral' | /**
 * Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
 */
'placeable-player' | /**
 * Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
 */
'placeable-enemy' | /**
 * Determines whether the entity needs to be aligned with the invisible grid within the world. Most entities are confined in this way, with a few exceptions such as trees and land mines.
 */
'placeable-off-grid' | /**
 * Makes it possible to blueprint, deconstruct, and repair the entity (which can be turned off again using the specific flags). Makes it possible for the biter AI to target the entity as a distraction. Enables dust to automatically be created when building the entity. If the entity does not have a `map_color` set, this flag makes the entity appear on the map with the default color specified by the UtilityConstants.
 */
'player-creation' | /**
 * Uses 45 degree angle increments when selecting direction.
 */
'building-direction-8-way' | /**
 * Used to automatically detect the proper direction of the entity if possible. Used by the pump, train stop, and train signal by default.
 */
'filter-directions' | /**
 * When set, entity will be possible to obtain by using {@link LuaGameScript::get_entity_by_unit_number | runtime:LuaGameScript::get_entity_by_unit_number}.
 */
'get-by-unit-number' | /**
 * Used to specify that the entity breathes air, and is thus affected by poison.
 */
'breaths-air' | /**
 * Used to specify that the entity can not be 'healed' by repair packs.
 */
'not-repairable' | /**
 * Prevents the entity from being drawn on the map.
 */
'not-on-map' | /**
 * Prevents the entity from being deconstructed.
 */
'not-deconstructable' | /**
 * Prevents the entity from being part of a blueprint.
 */
'not-blueprintable' | /**
 * Always show the entity in selection lists/Factoriopedia.
 */
'always-show' | /**
 * Hides the alt-info of this entity when in alt-mode.
 */
'hide-alt-info' | /**
 * Does not apply fire stickers to the entity.
 */
'not-flammable' | /**
 * Prevents inserters and loaders from taking items from this entity.
 */
'no-automated-item-removal' | /**
 * Prevents inserters and loaders from inserting items into this entity.
 */
'no-automated-item-insertion' | /**
 * Prevents the entity from being copy-pasted.
 */
'no-copy-paste' | /**
 * Disallows selection of the entity even when a selection box is specified for other reasons. For example, selection boxes are used to determine the size of outlines to be shown when highlighting entities inside electric pole ranges.
 */
'not-selectable-in-game' | /**
 * Prevents the entity from being selected by the upgrade planner.
 */
'not-upgradable' | /**
 * Prevents the entity from being shown in the kill statistics.
 */
'not-in-kill-statistics' | 'building-direction-16-way' | /**
 * For entities with control behavior that supports logistic connection, if this flag is set then entity will not be able to connect to logistic network.
 */
'no-logistic-connection' | 'snap-to-rail-support-spot' | /**
 * Prevents the entity from being shown in the "made in" list in recipe tooltips and Factoriopedia.
 */
'not-in-made-in' | /**
 * Prevents the entity from being shown in the bonus GUI.
 */
'not-in-bonus-gui' | /**
 * Prevents the entity from being shown in the mined-by tooltip of resources.
 */
'not-in-mined-by';
/**
 * A set of flags. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
 *
 * By default, none of these flags are set.
 */
type EntityPrototypeFlags = Record<EntityPrototypeFlag, true>;
interface EntityRendererSearchBoxLimits {
    left: uint8;
    top: uint8;
    right: uint8;
    bottom: uint8;
}
interface EntitySearchFilters {
    area?: BoundingBox;
    /**
     * Has precedence over area field.
     */
    position?: MapPosition;
    /**
     * If given with position, will return all entities within the radius of the position.
     */
    radius?: double;
    /**
     * An empty array means nothing matches the name filter.
     */
    name?: EntityID | EntityID[];
    /**
     * An empty array means nothing matches the type filter.
     */
    type?: string | string[];
    /**
     * An empty array means nothing matches the ghost_name filter.
     */
    ghost_name?: EntityID | EntityID[];
    /**
     * An empty array means nothing matches the ghost_type filter.
     */
    ghost_type?: string | string[];
    direction?: defines.direction | defines.direction[];
    collision_mask?: CollisionLayerID | CollisionLayerID[] | Record<CollisionLayerID, true>;
    force?: ForceSet;
    to_be_deconstructed?: boolean;
    to_be_upgraded?: boolean;
    limit?: uint32;
    is_military_target?: boolean;
    has_item_inside?: ItemWithQualityID;
    quality?: QualityCondition;
    /**
     * Whether the filters should be inverted.
     */
    invert?: boolean;
}
/**
 * An entity prototype with optional quality specification. Can be specified in one of four ways.
 */
type EntityWithQualityID = /**
 * The entity. Both prototype and quality of the entity will be used.
 */
LuaEntity | /**
 * The entity prototype. Normal quality will be used.
 */
LuaEntityPrototype | /**
 * The prototype name. Normal quality will be used.
 */
string | /**
 * A table of entity prototype and quality.
 */
EntityIDAndQualityIDPair;
/**
 * An equipment prototype may be specified in one of three ways.
 */
type EquipmentID = /**
 * The equipment prototype.
 */
LuaEquipmentPrototype | /**
 * The equipment.
 */
LuaEquipment | /**
 * The prototype name.
 */
string;
/**
 * An equipment prototype with optional quality specification.
 */
interface EquipmentIDAndQualityIDPair {
    /**
     * Equipment prototype.
     */
    name: EquipmentID;
    /**
     * Quality prototype. Normal quality will be used if not specified.
     */
    quality?: QualityID;
}
/**
 * A table used to define a manual shape for a piece of equipment.
 */
interface EquipmentPoint {
    x: uint32;
    y: uint32;
}
/**
 * Position inside an equipment grid. This uses the same format as {@link MapPosition | runtime:MapPosition}, meaning it can be specified either with or without explicit keys.
 * @example ```
-- Explicit definition
{x = 5, y = 2}
{y = 2, x = 5}
```
 * @example ```
-- Shorthand
{1, 2}
```
 */
type EquipmentPosition = {
    x: int32;
    y: int32;
} | [
    int32,
    int32
];
interface BaseEquipmentPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'item-to-place' | 'type';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type EquipmentPrototypeFilter = BaseEquipmentPrototypeFilter | EquipmentPrototypeFilterType;
/**
 *
 * Applies to variant case `type`
 */
interface EquipmentPrototypeFilterType extends BaseEquipmentPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
interface EquipmentWithQualityCounts {
    /**
     * Name of the equipment prototype.
     */
    name: string;
    /**
     * The number of equipment items.
     */
    count: uint32;
    /**
     * Name of the equipment's quality prototype.
     */
    quality: string;
}
/**
 * An equipment prototype with optional quality specification.
 */
type EquipmentWithQualityID = /**
 * The equipment prototype. Normal quality will be used.
 */
LuaEquipmentPrototype | /**
 * The equipment. Both prototype and quality of the provided equipment will be used.
 */
LuaEquipment | /**
 * The prototype name. Normal quality will be used.
 */
string | /**
 * A table of equipment prototype and quality.
 */
EquipmentIDAndQualityIDPair;
/**
 * Information about the event that has been raised. The table can also contain other fields depending on the type of event. See {@link the list of Factorio events | runtime:events} for more information on these.
 */
interface EventData {
    /**
     * The identifier of the event this handler was registered to.
     */
    name: defines.events;
    /**
     * The tick during which the event happened.
     */
    tick: MapTick;
    /**
     * The name of the mod that raised the event if it was raised using {@link LuaBootstrap::raise_event | runtime:LuaBootstrap::raise_event}.
     */
    mod_name?: string;
}
/**
 * Used to filter out irrelevant event callbacks in a performant way.
 *
 * Filters are always used as an array of filters of a specific type. Every filter can only be used with its corresponding event, and different types of event filters can not be mixed.
 */
type EventFilter = (LuaSegmentedUnitDiedEventFilter | LuaScriptRaisedTeleportedEventFilter | LuaPreRobotMinedEntityEventFilter | LuaScriptRaisedBuiltEventFilter | LuaPlatformMinedEntityEventFilter | LuaRobotBuiltEntityEventFilter | LuaPrePlayerMinedEntityEventFilter | LuaEntityDeconstructionCancelledEventFilter | LuaPreGhostUpgradedEventFilter | LuaPlatformBuiltEntityEventFilter | LuaPrePlatformMinedEntityEventFilter | LuaEntityClonedEventFilter | LuaPlayerRepairedEntityEventFilter | LuaPostEntityDiedEventFilter | LuaScriptRaisedDestroySegmentedUnitEventFilter | LuaSegmentedUnitDamagedEventFilter | LuaPreGhostDeconstructedEventFilter | LuaPlayerMinedEntityEventFilter | LuaSectorScannedEventFilter | LuaRobotMinedEntityEventFilter | LuaEntityMarkedForDeconstructionEventFilter | LuaPostSegmentedUnitDiedEventFilter | LuaScriptRaisedReviveEventFilter | LuaPlayerBuiltEntityEventFilter | LuaUpgradeCancelledEventFilter | LuaEntityDamagedEventFilter | LuaEntityDiedEventFilter | LuaEntityMarkedForUpgradeEventFilter | LuaSegmentedUnitCreatedEventFilter | LuaScriptRaisedDestroyEventFilter)[];
interface ExplosionDefinition {
    name: LuaEntityPrototype;
    offset: Vector;
}
type FactoriopediaID = LuaItemPrototype | LuaFluidPrototype | LuaRecipePrototype | LuaEntityPrototype | LuaTilePrototype | LuaSpaceLocationPrototype | /**
 * Does not actually have an entry in Factoriopedia.
 */
LuaTechnologyPrototype | LuaAmmoCategoryPrototype | LuaSpaceConnectionPrototype | LuaAsteroidChunkPrototype | LuaVirtualSignalPrototype | LuaSurfacePrototype;
/**
 * Identifies a statistics prototype, depending on the statistics type.
 */
type FlowStatisticsID = /**
 * Used with item production statistics.
 */
ItemWithQualityID | /**
 * Used with fluid production statistics.
 */
FluidID | /**
 * Used with electric network, entity build count, and kill count statistics.
 */
EntityWithQualityID | /**
 * Used with pollution statistics.
 */
EntityID;
interface Fluid {
    /**
     * Fluid prototype name of the fluid.
     */
    name: string;
    /**
     * Amount of the fluid.
     */
    amount: double;
    /**
     * The temperature. When reading this field will always be present. It is not necessary to specify it when writing, however. When not specified, the fluid will be set to the fluid's default temperature as specified in the fluid's prototype.
     */
    temperature?: float;
}
/**
 * A fluid amount. The amount is stored as a fixed-size signed 64 bit integer, with 24 bits reserved for decimal precision, meaning the smallest value step is `1/2^24`.
 */
type FluidAmount = double;
interface FluidBoxConnectionRecord {
    this_linked_connection_id: uint32;
    other_entity: LuaEntity;
    other_linked_connection_id: uint32;
}
interface FluidBoxNeighbourRecord {
    entity: LuaEntity;
    index: FluidStorageIndex;
}
type FluidFlowDirection = 'input-output' | 'input' | 'output';
/**
 * A fluid may be specified in one of three ways.
 */
type FluidID = /**
 * The fluid name.
 */
string | /**
 * The fluid prototype.
 */
LuaFluidPrototype | /**
 * The fluid.
 */
Fluid;
/**
 * @example ```
-- Products of the "advanced-oil-processing" recipe
{{type="fluid", name="heavy-oil", amount=1},
  {type="fluid", name="light-oil", amount=4.5},
  {type="fluid", name="petroleum-gas", amount=5.5}}
```
 */
interface FluidProduct {
    type: 'fluid';
    /**
     * Prototype name of the result.
     */
    name: string;
    /**
     * Amount of the fluid to give. If not returned, `amount_min` and `amount_max` will be present instead.
     */
    amount?: double;
    /**
     * Minimal amount of the fluid to give. Not returned if `amount` is returned.
     */
    amount_min?: double;
    /**
     * Maximum amount of the fluid to give. Not returned if `amount` is returned.
     */
    amount_max?: double;
    /**
     * A value in range `[0, 1]`. Fluid is only given with this probability; otherwise no product is produced.
     */
    independent_probability: double;
    shared_probability: SharedProbabilityDefinition;
    /**
     * How much of this product is ignored by statistics.
     */
    ignored_by_stats?: double;
    /**
     * How much of this product is ignored by productivity.
     */
    ignored_by_productivity?: double;
    /**
     * The fluid temperature of this product.
     */
    temperature?: float;
    fluidbox_index?: uint32;
}
interface BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'name' | 'subgroup' | 'default-temperature' | 'max-temperature' | 'heat-capacity' | 'fuel-value' | 'emissions-multiplier' | 'gas-temperature';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type FluidPrototypeFilter = BaseFluidPrototypeFilter | FluidPrototypeFilterDefaultTemperature | FluidPrototypeFilterEmissionsMultiplier | FluidPrototypeFilterFuelValue | FluidPrototypeFilterGasTemperature | FluidPrototypeFilterHeatCapacity | FluidPrototypeFilterMaxTemperature | FluidPrototypeFilterName | FluidPrototypeFilterSubgroup;
/**
 *
 * Applies to variant case `default-temperature`
 */
interface FluidPrototypeFilterDefaultTemperature extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'default-temperature';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `emissions-multiplier`
 */
interface FluidPrototypeFilterEmissionsMultiplier extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'emissions-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `fuel-value`
 */
interface FluidPrototypeFilterFuelValue extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-value';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `gas-temperature`
 */
interface FluidPrototypeFilterGasTemperature extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'gas-temperature';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `heat-capacity`
 */
interface FluidPrototypeFilterHeatCapacity extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'heat-capacity';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `max-temperature`
 */
interface FluidPrototypeFilterMaxTemperature extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'max-temperature';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 * For use within nested filters such as the `has-product-fluid` filter of array{@link [RecipePrototypeFilter | runtime:RecipePrototypeFilter}].
 *
 * To get a specific prototype by name, see {@link LuaPrototypes::fluid | runtime:LuaPrototypes::fluid}.
 * Applies to variant case `name`
 */
interface FluidPrototypeFilterName extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name, or list of acceptable names.
     */
    'name': string | string[];
}
/**
 *
 * Applies to variant case `subgroup`
 */
interface FluidPrototypeFilterSubgroup extends BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'subgroup';
    /**
     * A {@link LuaItemSubGroup | runtime:LuaItemSubGroup} name
     */
    'subgroup': string;
}
/**
 * Valid values are from 1 up to {@link LuaEntity::fluids_count | runtime:LuaEntity::fluids_count}.
 */
type FluidStorageIndex = uint32;
interface FogEffectProperties {
    color1: Color;
    color2: Color;
    tick_factor: float;
}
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
 * A force may be specified in one of three ways.
 */
type ForceID = /**
 * Name of the force, same as {@link LuaForce::name | runtime:LuaForce::name}.
 */
string | /**
 * Index of the force, same as {@link LuaForce::index | runtime:LuaForce::index}.
 */
uint8 | /**
 * A reference to {@link LuaForce | runtime:LuaForce} may be passed directly.
 */
LuaForce;
/**
 * Set of forces. Can be specified in one of two ways.
 */
type ForceSet = /**
 * Array of many forces.
 */
ForceID[] | /**
 * A single force.
 */
ForceID;
interface FurnaceBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `true`.
     */
    include_in_crafting?: boolean;
    /**
     * Defaults to `false`.
     */
    read_fuel?: boolean;
    /**
     * Defaults to `false`.
     */
    read_recipe_finished?: boolean;
    /**
     * Defaults to `false`
     */
    read_ingredients?: boolean;
    /**
     * Defaults to `false`.
     */
    read_working?: boolean;
    recipe_finished_signal?: SignalID;
    working_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
/**
 * Parameters that affect the look and control of the game. Updating any of the member attributes here will immediately take effect in the game engine.
 */
interface GameViewSettings {
    /**
     * Makes tall entities translucent and unselectable.
     */
    hide_tall_entities: boolean;
    /**
     * Show the flashing alert icons next to the player's toolbar.
     */
    show_alert_gui: boolean;
    /**
     * Show the controller GUI elements. This includes the toolbar, the selected tool slot, the armour slot, and the gun and ammunition slots.
     */
    show_controller_gui: boolean;
    /**
     * Shows or hides the crafting queue.
     */
    show_crafting_queue: boolean;
    /**
     * Show overlay icons on entities. Also known as "alt-mode".
     */
    show_entity_info: boolean;
    /**
     * Shows or hides the tooltip that is displayed when selecting an entity.
     */
    show_entity_tooltip: boolean;
    /**
     * Shows or hides the mouse and keyboard/controller button hints in the bottom left corner if they are enabled in the interface settings.
     */
    show_hotkey_suggestions: boolean;
    /**
     * Shows or hides the view options when map is opened.
     */
    show_map_view_options: boolean;
    /**
     * Show the chart in the upper right-hand corner of the screen.
     */
    show_minimap: boolean;
    /**
     * Shows or hides the pins GUI on the right side of the screen.
     */
    show_pins_gui: boolean;
    /**
     * Shows or hides quickbar of shortcuts.
     */
    show_quickbar: boolean;
    /**
     * When `true` (`false` is default), the rails will always show the rail block visualisation.
     */
    show_rail_block_visualisation: boolean;
    /**
     * Show research progress and name in the upper right-hand corner of the screen.
     */
    show_research_info: boolean;
    /**
     * Shows or hides the shortcut bar.
     */
    show_shortcut_bar: boolean;
    /**
     * Shows or hides the buttons row.
     */
    show_side_menu: boolean;
    /**
     * Shows or hides the surface list while in Remote View.
     */
    show_surface_list: boolean;
    /**
     * Shows or hides the tool window with the weapons and armor.
     */
    show_tool_bar: boolean;
    /**
     * When `true` (the default), mousing over an entity will select it. Otherwise, moving the mouse won't update entity selection.
     */
    update_entity_selection: boolean;
}
interface GenericOnOffBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface GhostShimmerConfig {
    tint: Color;
    distortion: float;
    blend_mode: int32;
    visualize_borders: boolean;
    proportional_distortion: boolean;
    world_uv_modulo: float;
    overlay_layers: GhostShimmerOverlayData[];
    distortion_layers: GhostShimmerDistortionData[];
}
interface GhostShimmerDistortionData {
    shape: int32;
    intensity: float;
    x: float;
    y: float;
}
interface GhostShimmerOverlayData {
    blend_mode: int32;
    shape: int32;
    x: float;
    y: float;
    tint: Color;
    cutoff: float;
}
interface GhostTintSet {
    ghost_tint: Color;
    ghost_delivery_tint: Color;
    tile_ghost_tint: Color;
    tile_ghost_delivery_tint: Color;
    wire_tint: Color;
}
interface GlobalTintEffectProperties {
    global_intensity: float;
    global_scale: float;
    zoom_factor: float;
    zoom_intensity: float;
}
interface GuiAnchor {
    gui: defines.relative_gui_type;
    position: defines.relative_gui_position;
    /**
     * If provided, only anchors the GUI element when the opened things type matches the type.
     */
    type?: string;
    /**
     * If provided, only anchors the GUI element when the opened thing matches the name. `name` takes precedence over `names`.
     */
    name?: string;
    /**
     * If provided, only anchors the GUI element when the opened thing matches one of the names. When reading an anchor, `names` is always populated.
     */
    names?: string[];
    /**
     * Defaults to `"only_real"`.
     */
    ghost_mode?: 'both' | 'only_ghosts' | 'only_real';
}
/**
 * Used for specifying where a GUI arrow should point to.
 */
interface BaseGuiArrowSpecification {
    margin: uint32;
    /**
     * This determines which of the following fields will be required.
     */
    type: GuiArrowType;
}
/**
 * Used for specifying where a GUI arrow should point to.
 */
type GuiArrowSpecification = BaseGuiArrowSpecification | GuiArrowSpecificationCraftingQueue | GuiArrowSpecificationEntity | GuiArrowSpecificationItemStack | GuiArrowSpecificationPosition;
/**
 *
 * Applies to variant case `crafting_queue`
 */
interface GuiArrowSpecificationCraftingQueue extends BaseGuiArrowSpecification {
    /**
     * This determines which of the following fields will be required.
     */
    'type': 'crafting_queue';
    /**
     * Index in the crafting queue to point to.
     */
    'crafting_queueindex': uint32;
}
/**
 *
 * Applies to variant case `entity`
 */
interface GuiArrowSpecificationEntity extends BaseGuiArrowSpecification {
    /**
     * This determines which of the following fields will be required.
     */
    'type': 'entity';
    'entity': LuaEntity;
}
/**
 *
 * Applies to variant case `item_stack`
 */
interface GuiArrowSpecificationItemStack extends BaseGuiArrowSpecification {
    /**
     * This determines which of the following fields will be required.
     */
    'type': 'item_stack';
    /**
     * Which inventory the stack is in.
     */
    'inventory_index': defines.inventory;
    /**
     * Which stack to point to.
     */
    'item_stack_index': uint32;
    'source': 'player' | 'target' | 'player-quickbar';
}
/**
 *
 * Applies to variant case `position`
 */
interface GuiArrowSpecificationPosition extends BaseGuiArrowSpecification {
    /**
     * This determines which of the following fields will be required.
     */
    'type': 'position';
    'position': MapPosition;
}
/**
 * Used by {@link GuiArrowSpecification | runtime:GuiArrowSpecification}.
 */
type GuiArrowType = /**
 * Will remove the arrow entirely.
 */
'nowhere' | /**
 * Will point to the current goal.
 */
'goal' | 'entity_info' | 'active_window' | 'entity' | 'position' | 'crafting_queue' | /**
 * Will point to a given item stack in an inventory.
 */
'item_stack';
/**
 * Direction of a {@link LuaGuiElement's | runtime:LuaGuiElement::direction} layout.
 */
type GuiDirection = 'horizontal' | 'vertical';
type GuiElementType = /**
 * A clickable element. Relevant event: {@link on_gui_click | runtime:on_gui_click}
 */
'button' | /**
 * A `button` that displays a sprite rather than text. Relevant event: {@link on_gui_click | runtime:on_gui_click}
 */
'sprite-button' | /**
 * A clickable element with a check mark that can be turned off or on. Relevant event: {@link on_gui_checked_state_changed | runtime:on_gui_checked_state_changed}
 */
'checkbox' | /**
 * An invisible container that lays out its children either horizontally or vertically.
 */
'flow' | /**
 * A non-transparent box that contains other elements. It can have a title (set via the `caption` attribute). Just like a `flow`, it lays out its children either horizontally or vertically. Relevant event: {@link on_gui_location_changed | runtime:on_gui_location_changed}
 */
'frame' | /**
 * A piece of text.
 */
'label' | /**
 * A horizontal or vertical separation line.
 */
'line' | /**
 * A partially filled bar that can be used to indicate progress.
 */
'progressbar' | /**
 * An invisible container that lays out its children in a specific number of columns. The width of each column is determined by the widest element it contains.
 */
'table' | /**
 * A single-line box the user can type into. Relevant events: {@link on_gui_text_changed | runtime:on_gui_text_changed}, {@link on_gui_confirmed | runtime:on_gui_confirmed}
 */
'textfield' | /**
 * An element that is similar to a `checkbox`, but with a circular appearance. Clicking a selected radio button will not unselect it. Radio buttons are not linked to each other in any way. Relevant event: {@link on_gui_checked_state_changed | runtime:on_gui_checked_state_changed}
 */
'radiobutton' | /**
 * An element that shows an image.
 */
'sprite' | /**
 * An invisible element that is similar to a `flow`, but has the ability to show and use scroll bars.
 */
'scroll-pane' | /**
 * A drop-down containing strings of text. Relevant event: {@link on_gui_selection_state_changed | runtime:on_gui_selection_state_changed}
 */
'drop-down' | /**
 * A list of strings, only one of which can be selected at a time. Shows a scroll bar if necessary. Relevant event: {@link on_gui_selection_state_changed | runtime:on_gui_selection_state_changed}
 */
'list-box' | /**
 * A camera that shows the game at the given position on the given surface. It can visually track an {@link entity | runtime:LuaGuiElement::entity} that is set after the element has been created.
 */
'camera' | /**
 * A button that lets the player pick from a certain kind of prototype, with optional filtering. Relevant event: {@link on_gui_elem_changed | runtime:on_gui_elem_changed}
 */
'choose-elem-button' | /**
 * A multi-line `textfield`. Relevant event: {@link on_gui_text_changed | runtime:on_gui_text_changed}
 */
'text-box' | /**
 * A horizontal number line which can be used to choose a number. Relevant event: {@link on_gui_value_changed | runtime:on_gui_value_changed}
 */
'slider' | /**
 * A minimap preview, similar to the normal player minimap. It can visually track an {@link entity | runtime:LuaGuiElement::entity} that is set after the element has been created.
 */
'minimap' | /**
 * A preview of an entity. The {@link entity | runtime:LuaGuiElement::entity} has to be set after the element has been created.
 */
'entity-preview' | /**
 * An empty element that just exists. The root GUI elements `screen` and `relative` are `empty-widget`s.
 */
'empty-widget' | /**
 * A collection of `tab`s and their contents. Relevant event: {@link on_gui_selected_tab_changed | runtime:on_gui_selected_tab_changed}
 */
'tabbed-pane' | /**
 * A tab for use in a `tabbed-pane`.
 */
'tab' | /**
 * A switch with three possible states. Can have labels attached to either side. Relevant event: {@link on_gui_switch_state_changed | runtime:on_gui_switch_state_changed}
 */
'switch' | 'inventory';
/**
 * Screen coordinates of a GUI element in a {@link LuaGui | runtime:LuaGui}. This uses the same format as {@link TilePosition | runtime:TilePosition}, meaning it can be specified either with or without explicit keys.
 */
type GuiLocation = {
    x: int32;
    y: int32;
} | [
    int32,
    int32
];
interface GunShift4Way {
    north: Vector;
    east: Vector;
    south: Vector;
    west: Vector;
}
interface HeatConnectionDefinition {
    position: Vector;
    direction: defines.direction;
}
interface HeatPipeBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    read_temperature?: boolean;
    temperature_signal: SignalID;
}
/**
 * The settings used by a heat-interface type entity.
 */
interface HeatSetting {
    /**
     * The target temperature. Defaults to the minimum temperature of the heat buffer.
     */
    temperature?: double;
    /**
     * Defaults to `"at-least"`.
     */
    mode?: HeatSettingMode;
}
type HeatSettingMode = 'at-least' | 'at-most' | 'exactly' | 'add' | 'remove';
/**
 * All base prototype types.
 */
type IDType = 'custom-input' | 'equipment-grid' | 'entity' | 'particle' | 'item' | 'collision-layer' | 'airborne-pollutant' | 'tile' | 'decorative' | 'recipe-category' | 'item-group' | 'item-subgroup' | 'recipe' | 'fluid' | 'ammo-category' | 'fuel-category' | 'resource-category' | 'technology' | 'noise-function' | 'noise-expression' | 'autoplace-control' | 'equipment' | 'damage-type' | 'virtual-signal' | 'achievement' | 'module-category' | 'equipment-category' | 'mod-setting' | 'trivial-smoke' | 'asteroid-chunk' | 'quality' | 'surface-property' | 'space-location' | 'space-connection' | 'procession-layer-inheritance-group' | 'procession' | 'active-trigger' | 'shortcut' | 'burner-usage' | 'surface' | 'mod-data' | 'custom-event';
interface IconDrawSpecification {
    shift: Vector;
    scale: float;
    scale_for_many: float;
    render_layer: 'entity-info-icon' | 'entity-info-icon-above' | 'air-entity-info-icon';
}
interface IconSequencePositioning {
    inventory_index: defines.inventory;
    max_icons_per_row: uint8;
    max_icon_rows: uint8;
    shift: Vector;
    scale: float;
    separation_multiplier: float;
    multi_row_initial_height_modifier: float;
}
/**
 * A single filter used by an infinity-filters instance.
 */
interface InfinityInventoryFilter {
    /**
     * Name of the item. When reading a filter, this is a string.
     */
    name: ItemID;
    /**
     * Quality of the item. Defaults to `"normal"`. When reading a filter, this is a string.
     */
    quality?: QualityID;
    /**
     * The count of the filter. Defaults to 0.
     */
    count?: ItemCountType;
    /**
     * Defaults to `"at-least"`.
     */
    mode?: 'at-least' | 'at-most' | 'exactly';
    /**
     * The index of this filter in the filters list. Not required when writing a filter.
     */
    index?: uint32;
}
/**
 * A single filter used by an infinity-pipe type entity.
 */
interface InfinityPipeFilter {
    /**
     * Name of the fluid.
     */
    name: string;
    /**
     * The fill percentage the pipe (for example `0.5` for 50%). Can't be negative.
     */
    percentage?: double;
    /**
     * The temperature of the fluid. Defaults to the default/minimum temperature of the fluid.
     */
    temperature?: double;
    /**
     * Defaults to `"at-least"`.
     */
    mode?: 'at-least' | 'at-most' | 'exactly' | 'add' | 'remove';
}
interface BaseIngredient {
    type: 'item' | 'fluid';
    /**
     * Prototype name of the required item or fluid.
     */
    name: string;
}
type Ingredient = BaseIngredient | IngredientFluid | IngredientItem;
/**
 *
 * Applies to variant case `fluid`
 */
interface IngredientFluid extends BaseIngredient {
    'type': 'fluid';
    /**
     * Amount of the fluid.
     */
    'amount': double;
    'fluidbox_index'?: uint32;
    'fluidbox_multiplier'?: uint8;
    /**
     * How much of this ingredient is ignored by statistics.
     */
    'ignored_by_stats'?: double;
    /**
     * The maximum fluid temperature allowed.
     */
    'maximum_temperature'?: float;
    /**
     * The minimum fluid temperature required.
     */
    'minimum_temperature'?: float;
    'optional_fluidbox_indexes'?: uint32[];
    /**
     * When minimum and maximum temperature are the same, this property will be present instead of the other two.
     */
    'temperature'?: float;
}
/**
 *
 * Applies to variant case `item`
 */
interface IngredientItem extends BaseIngredient {
    'type': 'item';
    /**
     * Amount of the item.
     */
    'amount': uint16;
    /**
     * How much of this ingredient is ignored by statistics.
     */
    'ignored_by_stats'?: uint16;
    'quality_change'?: int8;
    'quality_max'?: QualityID;
    'quality_min'?: QualityID;
    'spoil_weight'?: float;
}
interface InserterBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    circuit_set_filters?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_read_hand_contents?: boolean;
    /**
     * Defaults to `pulse`.
     */
    circuit_hand_read_mode?: defines.control_behavior.inserter.hand_read_mode;
    /**
     * Defaults to `false`. Whether the inserter hand size is controlled by the circuit network.
     */
    circuit_set_stack_size?: boolean;
    stack_control_input_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface InventoryPosition {
    /**
     * The ID of the inventory to insert into.
     */
    inventory: defines.inventory;
    /**
     * The stack index of the inventory to insert into. Uses 0-based indexing, in contrast to the 1-based indexing of most other inventory-related functions.
     */
    stack: ItemStackIndex;
    /**
     * How many items to insert. Defaults to `1`.
     */
    count?: ItemCountType;
}
interface InventoryWithCustomStackSizeSpecification {
    stack_size_multiplier: double;
    stack_size_min: ItemCountType;
    stack_size_max: ItemCountType;
    stack_size_override: Record<string, ItemCountType>;
    with_bar: boolean;
}
type ItemCountType = uint32;
/**
 * An item filter may be specified in two ways, either as a string which is an item prototype name or as a table.
 *
 * If this is specified as a string that is an item prototype name, then quality is set to `"normal"` and the comparator is set to `"="`, so only normal quality items will match the filter.
 */
type ItemFilter = {
    /**
     * The item.
     */
    name?: ItemID;
    /**
     * The quality. Defaults to empty, so any quality items will match the filter.
     */
    quality?: QualityID;
    /**
     * The quality comparison type. Defaults to `"="`.
     */
    comparator?: ComparatorString;
} | string;
/**
 * An item group may be specified in one of two ways.
 */
type ItemGroupID = /**
 * The item group prototype.
 */
LuaItemGroup | /**
 * The prototype name.
 */
string;
interface ItemHealthColorData {
    color: Color;
    threshold: float;
}
/**
 * An item prototype may be specified in one of four ways.
 */
type ItemID = /**
 * Item prototype.
 */
LuaItemPrototype | /**
 * Non empty item stack.
 */
LuaItemStack | /**
 * The item.
 */
LuaItem | /**
 * The prototype name.
 */
string;
/**
 * An item prototype with optional quality specification.
 */
interface ItemIDAndQualityIDPair {
    /**
     * Item prototype. Returns `LuaItemPrototype` when read.
     */
    name: ItemID;
    /**
     * Quality prototype. Normal quality will be used if not specified. Returns `LuaQualityPrototype` when read.
     */
    quality?: QualityID;
}
interface ItemIDFilter {
    /**
     * The item name.
     */
    name: string;
    /**
     * The name of the quality.
     */
    quality?: string;
    /**
     * The quality comparison type.
     */
    comparator?: ComparatorString;
}
interface ItemInventoryPositions {
    /**
     * A list of stacks into which items should be inserted.
     */
    in_inventory?: InventoryPosition[];
    /**
     * Defaults to `0`. Number of items to request for the equipment grid. When the items arrive they will be used to revive the first matching ghost equipment.
     */
    grid_count?: ItemCountType;
}
interface ItemLocationData {
    surface: LuaSurface;
    entity?: LuaEntity;
    player?: LuaPlayer;
    position: MapPosition;
    force: LuaForce;
}
/**
 * @example ```
-- Products of the "steel-chest" recipe (an array of Product)
{{type="item", name="steel-chest", amount=1}}
```
 * @example ```
-- What a custom recipe would look like that had a probability of 0.5 to return a
-- minimum amount of 1 and a maximum amount of 5
{{type="item", name="custom-item", independent_probability=0.5, amount_min=1, amount_max=5}}
```
 */
interface ItemProduct {
    type: 'item';
    /**
     * Prototype name of the result.
     */
    name: string;
    /**
     * Amount of the item to give. If not returned, `amount_min` and `amount_max` will be present instead.
     */
    amount?: uint16;
    /**
     * Minimal amount of the item to give. Not returned if `amount` is returned.
     */
    amount_min?: uint16;
    /**
     * Maximum amount of the item to give. Not returned if `amount` is returned.
     */
    amount_max?: uint16;
    /**
     * A value in range `[0, 1]`. Item is only given with this probability; otherwise no product is produced.
     */
    independent_probability: double;
    shared_probability: SharedProbabilityDefinition;
    /**
     * How much of this product is ignored by statistics.
     */
    ignored_by_stats?: uint16;
    /**
     * How much of this product is ignored by productivity.
     */
    ignored_by_productivity?: uint16;
    /**
     * Probability that a craft will yield one additional product. Also applies to bonus crafts caused by productivity.
     */
    extra_count_fraction?: float;
    percent_spoiled?: float;
    always_fresh?: boolean;
    reset_freshness_on_craft?: boolean;
    quality_min?: QualityID;
    quality_max?: QualityID;
    quality_change?: int8;
    affected_by_quality: boolean;
}
interface BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'tool' | 'mergeable' | 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'item-with-inventory' | 'selection-tool' | 'item-with-label' | 'has-rocket-launch-products' | 'fuel' | 'used-by-labs' | 'place-result' | 'burnt-result' | 'place-as-tile' | 'placed-as-equipment-result' | 'plant-result' | 'spoil-result' | 'name' | 'type' | 'flag' | 'subgroup' | 'fuel-category' | 'stack-size' | 'fuel-value' | 'fuel-acceleration-multiplier' | 'fuel-top-speed-multiplier' | 'fuel-emissions-multiplier';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type ItemPrototypeFilter = BaseItemPrototypeFilter | ItemPrototypeFilterBurntResult | ItemPrototypeFilterFlag | ItemPrototypeFilterFuelAccelerationMultiplier | ItemPrototypeFilterFuelCategory | ItemPrototypeFilterFuelEmissionsMultiplier | ItemPrototypeFilterFuelTopSpeedMultiplier | ItemPrototypeFilterFuelValue | ItemPrototypeFilterName | ItemPrototypeFilterPlaceAsTile | ItemPrototypeFilterPlaceResult | ItemPrototypeFilterPlacedAsEquipmentResult | ItemPrototypeFilterPlantResult | ItemPrototypeFilterSpoilResult | ItemPrototypeFilterStackSize | ItemPrototypeFilterSubgroup | ItemPrototypeFilterType;
/**
 *
 * Applies to variant case `burnt-result`
 */
interface ItemPrototypeFilterBurntResult extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'burnt-result';
    /**
     * Filters for the burnt result.
     */
    'elem_filters'?: ItemPrototypeFilter[];
}
/**
 *
 * Applies to variant case `flag`
 */
interface ItemPrototypeFilterFlag extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'flag';
    'flag': ItemPrototypeFlag;
}
/**
 *
 * Applies to variant case `fuel-acceleration-multiplier`
 */
interface ItemPrototypeFilterFuelAccelerationMultiplier extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-acceleration-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `fuel-category`
 */
interface ItemPrototypeFilterFuelCategory extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-category';
    /**
     * A {@link LuaFuelCategoryPrototype | runtime:LuaFuelCategoryPrototype} name
     */
    'fuel-category': string;
}
/**
 *
 * Applies to variant case `fuel-emissions-multiplier`
 */
interface ItemPrototypeFilterFuelEmissionsMultiplier extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-emissions-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `fuel-top-speed-multiplier`
 */
interface ItemPrototypeFilterFuelTopSpeedMultiplier extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-top-speed-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `fuel-value`
 */
interface ItemPrototypeFilterFuelValue extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'fuel-value';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 * For use within nested filters such as the `has-product-item` filter of array{@link [RecipePrototypeFilter | runtime:RecipePrototypeFilter}].
 *
 * To get a specific prototype by name, see {@link LuaPrototypes::item | runtime:LuaPrototypes::item}.
 * Applies to variant case `name`
 */
interface ItemPrototypeFilterName extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name, or list of acceptable names.
     */
    'name': string | string[];
}
/**
 *
 * Applies to variant case `place-as-tile`
 */
interface ItemPrototypeFilterPlaceAsTile extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'place-as-tile';
    /**
     * Filters for the placed tile.
     */
    'elem_filters'?: TilePrototypeFilter[];
}
/**
 *
 * Applies to variant case `place-result`
 */
interface ItemPrototypeFilterPlaceResult extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'place-result';
    /**
     * Filters for the place result.
     */
    'elem_filters'?: EntityPrototypeFilter[];
}
/**
 *
 * Applies to variant case `placed-as-equipment-result`
 */
interface ItemPrototypeFilterPlacedAsEquipmentResult extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'placed-as-equipment-result';
    /**
     * Filters for the placed equipment.
     */
    'elem_filters'?: EquipmentPrototypeFilter[];
}
/**
 *
 * Applies to variant case `plant-result`
 */
interface ItemPrototypeFilterPlantResult extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'plant-result';
    /**
     * Filters for the plant result.
     */
    'elem_filters'?: EntityPrototypeFilter[];
}
/**
 *
 * Applies to variant case `spoil-result`
 */
interface ItemPrototypeFilterSpoilResult extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'spoil-result';
    /**
     * Filters for the spoil result.
     */
    'elem_filters'?: ItemPrototypeFilter[];
}
/**
 * Usage example:
 *
 * ```
 * prototypes.get_item_filtered({{filter = "stack-size", comparison = ">", value = 20}, {filter = "stack-size", comparison = "<", value = 100, mode = "and"}})
 * ```
 * Applies to variant case `stack-size`
 */
interface ItemPrototypeFilterStackSize extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'stack-size';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `subgroup`
 */
interface ItemPrototypeFilterSubgroup extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'subgroup';
    /**
     * A {@link LuaItemSubGroup | runtime:LuaItemSubGroup} name
     */
    'subgroup': string;
}
/**
 * Usage example:
 * ```
 * prototypes.get_item_filtered({{filter = "type", type = "armor"}})
 * ```
 * Applies to variant case `type`
 */
interface ItemPrototypeFilterType extends BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
/**
 * A {@link string | runtime:string} specifying an item prototype flag.
 */
type ItemPrototypeFlag = /**
 * Determines whether the logistics areas of roboports should be drawn when holding this item. Used by the deconstruction planner by default.
 */
'draw-logistic-overlay' | /**
 * Prevents the logistics areas of roboports from being drawn when holding this item.
 */
'disable-logistic-overlay' | /**
 * If this item is skipped by the trash-unrequested logic.
 */
'excluded-from-trash-unrequested' | /**
 * Whether the rocket passenger feature skips this item when checking lift weight.
 */
'excluded-from-character-lift-weight' | /**
 * Always shows the item in the logistic requests and filters GUIs (among others) even when the recipe for that item is locked.
 */
'always-show' | /**
 * Hides the item from the bonus GUI.
 */
'hide-from-bonus-gui' | /**
 * Hides the item from the tooltip that's shown when hovering over a burner inventory.
 */
'hide-from-fuel-tooltip' | /**
 * Prevents the item from being stacked. It also prevents the item from stacking in assembling machine input slots, which can otherwise exceed the item stack size if required by the recipe. Additionally, the item does not show an item count when in the cursor.
 */
'not-stackable' | /**
 * Makes construction bots prefer this item when building the entity specified by its `place_result`.
 */
'primary-place-result' | /**
 * Allows the item to be opened by the player, firing the {@link on_mod_item_opened | runtime:on_mod_item_opened} event.
 */
'mod-openable' | /**
 * Makes it so the item is deleted when clearing the cursor, instead of being put into the player's inventory. The copy-paste tools use this by default, for example.
 */
'only-in-cursor' | /**
 * Allows the item to be spawned by a quickbar shortcut or custom input.
 */
'spawnable' | 'spoil-result' | /**
 * Controls whether the spoil time ignores the spoil time modifier in the {@link DifficultySettings | runtime:DifficultySettings}.
 */
'ignore-spoil-time-modifier' | 'hide-health-bar-in-world' | 'hide-spoilage-bar-in-world' | 'no-item-on-ground-merging';
/**
 * A set of flags. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
 *
 * By default, none of these flags are set.
 */
type ItemPrototypeFlags = Record<ItemPrototypeFlag, true>;
interface ItemStackDefinition {
    /**
     * Prototype name of the item the stack holds.
     */
    name: string;
    /**
     * Number of items the stack holds. Defaults to `1`.
     */
    count?: ItemCountType;
    /**
     * Quality of the item the stack holds. Defaults to `"normal"`.
     */
    quality?: string;
    /**
     * Health of the items in the stack. Defaults to `1.0`.
     */
    health?: float;
    /**
     * Durability of the tool items in the stack.
     */
    durability?: double;
    /**
     * Amount of ammo in the ammo items in the stack.
     */
    ammo?: float;
    /**
     * Tags of the items with tags in the stack.
     */
    tags?: Tags;
    /**
     * Description of the items with tags in the stack.
     */
    custom_description?: LocalisedString;
    /**
     * The spoil percent for this item if the item can spoil. Defaults to `0`.
     */
    spoil_percent?: double;
}
/**
 * An item may be specified in one of three ways.
 * @example ```
-- All of these lines specify an item stack of one iron plate
{name="iron-plate"}
{name="iron-plate", count=1}
{name="iron-plate", count=1, quality="normal"}
```
 * @example ```
-- This is a stack of 47 copper plates
{name="copper-plate", count=47}
```
 * @example ```
--These are both full stacks of iron plates (for iron-plate, a full stack is 100 plates)
"iron-plate"
{name="iron-plate", count=100}
```
 */
type ItemStackIdentification = /**
 * The name of the item, which represents a full stack of that item.
 */
string | /**
 * The detailed definition of an item stack.
 */
ItemStackDefinition | LuaItemStack;
type ItemStackIndex = uint16;
interface ItemStackLocation {
    inventory: defines.inventory;
    slot: uint32;
}
interface ItemToPlace {
    /**
     * Name of the item prototype.
     */
    name: string;
    /**
     * The number of items.
     */
    count: ItemCountType;
}
interface ItemWithQualityCount {
    /**
     * Name of the item prototype.
     */
    name: string;
    /**
     * Quality of the item prototype.
     */
    quality: string;
    /**
     * The number of items.
     */
    count: ItemCountType;
}
/**
 * An item prototype with optional quality specification. Can be specified in one of four ways.
 */
type ItemWithQualityID = /**
 * The item stack. Both prototype and quality of the item stack will be used.
 */
LuaItemStack | /**
 * The item prototype. Normal quality will be used.
 */
LuaItemPrototype | /**
 * The prototype name. Normal quality will be used.
 */
string | /**
 * A table of item prototype and quality.
 */
ItemIDAndQualityIDPair;
interface LabBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    read_contents?: boolean;
    read_fuel?: boolean;
    read_research_cost?: boolean;
    set_research?: boolean;
    read_technology_level?: boolean;
    technology_level_signal: SignalID;
    conditions?: ResearchCondition[];
}
interface LabStoredDurability {
    /**
     * Quality of the currently consumed item.
     */
    quality?: QualityID;
    /**
     * Amount of durability stored. Must be >= 0.
     */
    durability: double;
}
interface LampBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    use_colors?: boolean;
    red_signal?: SignalID;
    green_signal?: SignalID;
    blue_signal?: SignalID;
    rgb_signal?: SignalID;
    /**
     * Defaults to `defines.control_behavior.lamp.color_mapping`.
     */
    color_mode?: defines.control_behavior.lamp.color_mode;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface LandMineBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
/**
 * The internal name of a game control (key binding).
 */
type LinkedGameControl = 'move-up' | 'move-down' | 'move-left' | 'move-right' | 'alternative-gui-move-up' | 'alternative-gui-move-down' | 'alternative-gui-move-left' | 'alternative-gui-move-right' | 'open-character-gui' | 'open-gui' | 'confirm-gui' | 'toggle-free-cursor' | 'mine' | 'build' | 'build-ghost' | 'super-forced-build' | 'clear-cursor' | 'pipette' | 'rotate' | 'reverse-rotate' | 'flip-horizontal' | 'flip-vertical' | 'pick-items' | 'drop-cursor' | 'show-info' | 'hide-tall-entities' | 'shoot-enemy' | 'shoot-selected' | 'next-weapon' | 'toggle-driving' | 'zoom-in' | 'zoom-out' | 'use-item' | 'alternative-use-item' | 'toggle-console' | 'copy-entity-settings' | 'paste-entity-settings' | 'controller-gui-logistics-tab' | 'controller-gui-character-tab' | 'controller-gui-crafting-tab' | 'toggle-rail-layer' | 'select-for-blueprint' | 'select-for-cancel-deconstruct' | 'select-for-super-forced-deconstruct' | 'reverse-select' | 'alt-reverse-select' | 'deselect' | 'cycle-blueprint-forwards' | 'cycle-blueprint-backwards' | 'focus-search' | 'larger-terrain-building-area' | 'smaller-terrain-building-area' | 'remove-pole-cables' | 'build-with-obstacle-avoidance' | 'add-station' | 'add-temporary-station' | 'rename-all' | 'fast-wait-condition' | 'drag-map' | 'move-tag' | 'place-in-chat' | 'place-ping' | 'pin' | 'activate-tooltip' | 'next-surface' | 'previous-surface' | 'cycle-quality-up' | 'cycle-quality-down' | 'scroll-tooltip-up' | 'scroll-tooltip-down' | 'visualize-entity-fluid-segments' | 'craft' | 'craft-5' | 'craft-all' | 'cancel-craft' | 'cancel-craft-5' | 'cancel-craft-all' | 'pick-item' | 'stack-transfer' | 'inventory-transfer' | 'fast-entity-transfer' | 'cursor-split' | 'stack-split' | 'inventory-split' | 'fast-entity-split' | 'toggle-filter' | 'open-item' | 'copy-inventory-filter' | 'paste-inventory-filter' | 'show-quick-panel' | 'next-quick-panel-page' | 'previous-quick-panel-page' | 'next-quick-panel-tab' | 'previous-quick-panel-tab' | 'rotate-active-quick-bars' | 'next-active-quick-bar' | 'previous-active-quick-bar' | 'quick-bar-button-1' | 'quick-bar-button-2' | 'quick-bar-button-3' | 'quick-bar-button-4' | 'quick-bar-button-5' | 'quick-bar-button-6' | 'quick-bar-button-7' | 'quick-bar-button-8' | 'quick-bar-button-9' | 'quick-bar-button-10' | 'quick-bar-button-1-secondary' | 'quick-bar-button-2-secondary' | 'quick-bar-button-3-secondary' | 'quick-bar-button-4-secondary' | 'quick-bar-button-5-secondary' | 'quick-bar-button-6-secondary' | 'quick-bar-button-7-secondary' | 'quick-bar-button-8-secondary' | 'quick-bar-button-9-secondary' | 'quick-bar-button-10-secondary' | 'action-bar-select-page-1' | 'action-bar-select-page-2' | 'action-bar-select-page-3' | 'action-bar-select-page-4' | 'action-bar-select-page-5' | 'action-bar-select-page-6' | 'action-bar-select-page-7' | 'action-bar-select-page-8' | 'action-bar-select-page-9' | 'action-bar-select-page-10' | 'copy' | 'cut' | 'paste' | 'cycle-clipboard-forwards' | 'cycle-clipboard-backwards' | 'undo' | 'redo' | 'toggle-menu' | 'toggle-map' | 'close-menu' | 'open-technology-gui' | 'production-statistics' | 'logistic-networks' | 'toggle-blueprint-library' | 'open-trains-gui' | 'open-factoriopedia' | 'back' | 'forward' | 'pause-game' | 'confirm-message' | 'previous-mod' | 'connect-train' | 'disconnect-train' | 'submit-feedback' | 'editor-next-variation' | 'editor-previous-variation' | 'editor-clone-item' | 'editor-delete-item' | 'editor-toggle-pause' | 'editor-tick-once' | 'editor-speed-up' | 'editor-speed-down' | 'editor-reset-speed' | 'editor-set-clone-brush-source' | 'editor-set-clone-brush-destination' | 'editor-switch-to-surface' | 'editor-remove-scripting-object' | 'debug-toggle-atlas-gui' | 'debug-toggle-gui-visibility' | 'debug-toggle-debug-settings' | 'debug-toggle-basic' | 'debug-reset-zoom' | 'debug-reset-zoom-2x' | 'toggle-gui-debug' | 'toggle-gui-style-view' | 'toggle-gui-shadows' | 'toggle-gui-glows' | 'open-prototypes-gui' | 'open-prototype-explorer-gui' | 'increase-ui-scale' | 'decrease-ui-scale' | 'reset-ui-scale' | 'slash-editor' | 'toggle-entity' | 'next-player-in-replay' | 'move-blueprint-absolute-grid-up' | 'move-blueprint-absolute-grid-down' | 'move-blueprint-absolute-grid-left' | 'move-blueprint-absolute-grid-right' | 'move-blueprint-entities-up' | 'move-blueprint-entities-down' | 'move-blueprint-entities-left' | 'move-blueprint-entities-right' | 'toggle-blueprint-snap-to-grid' | 'play-next-track' | 'play-previous-track' | 'pause-resume-music' | /**
 * Indicates no linked game control.
 */
'';
interface LoaderBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    circuit_set_filters?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_read_transfers?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
/**
 * Localised strings are a way to support translation of in-game text. They offer a language-independent code representation of the text that should be shown to players.
 *
 * It is an array where the first element is the key and the remaining elements are parameters that will be substituted for placeholders in the template designated by the key.
 *
 * The key identifies the string template. For example, `"gui-alert-tooltip.attack"` (for the template `"__1__ objects are being damaged"`; see the file `data/core/locale/en.cfg`).
 *
 * The template can contain placeholders such as `__1__` or `__2__`. These will be replaced by the respective parameter in the LocalisedString. The parameters themselves can be other localised strings, which will be processed recursively in the same fashion. Localised strings can not be recursed deeper than 20 levels and can not have more than 20 parameters.
 *
 * There are two special flags for the localised string, indicated by the key being a particular string. First, if the key is the empty string (`""`), then all parameters will be concatenated (after processing, if any are localised strings themselves). Second, if the key is a question mark (`"?"`), then the first valid parameter will be used. A parameter can be invalid if its name doesn't match any string template. If no parameters are valid, the last one is returned. This is useful to implement a fallback for missing locale templates.
 *
 * Furthermore, when an API function expects a localised string, it will also accept a regular string (i.e. not a table) which will not be translated, as well as a number, boolean or `nil`, which will be converted to their textual representation.
 * @example ```
-- In the English translation, this will print "No ammo"; in the Czech translation, it will print "Bez munice":
game.player.print({"description.no-ammo"})
-- The 'description.no-ammo' template contains no placeholders, so no further parameters are necessary.
```
 * @example ```
-- In the English translation, this will print "Durability: 5/9"; in the Japanese one, it will print "耐久度: 5/9":
game.player.print({"description.durability", 5, 9})
```
 * @example ```
-- This will print "hello" in all translations:
game.player.print({"", "hello"})
```
 * @example ```
-- This will print "Iron plate: 60" in the English translation and "Eisenplatte: 60" in the German translation.
game.print({"", {"item-name.iron-plate"}, ": ", 60})
```
 * @example ```
-- As an example of a localised string with fallback, consider this:
{"?", {"", {"entity-description.furnace"}, "\n"}, {"item-description.furnace"}, "optional fallback"}
-- If 'entity-description.furnace' exists, it is concatenated with "\n" and returned. Otherwise, if 'item-description.furnace'
--  exists, it is returned as-is. Otherwise, "optional fallback" is returned. If this value wasn't specified, the
--  translation result would be "Unknown key: 'item-description.furnace'".
```
 */
type LocalisedString = string | number | boolean | LuaObject | nil | LocalisedString[];
interface LogisticContainerBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    read_empty_slots?: boolean;
    empty_slots_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    set_requests?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_condition_enabled?: boolean;
    circuit_condition?: CircuitCondition;
}
interface LogisticFilter {
    /**
     * The item filter to put into the slot.
     */
    value?: SignalFilter;
    /**
     * The minimum amount to satisfy. If `min` is non-zero, and `value` is present, then the quality condition inside `value` does not allow quality ranges.
     */
    min?: int32;
    /**
     * The maximum amount to keep in inventory. `nil` for infinite.
     */
    max?: ItemCountType;
    /**
     * The minimum count that will be delivered to a space platform. `nil` if unchanged from the default.
     */
    minimum_delivery_count?: ItemCountType;
    /**
     * The space location to import from.
     */
    import_from?: SpaceLocationID;
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    request_from?: RequestFromLocation;
}
type LogisticFilterIndex = uint16;
interface LogisticGroup {
    members: LuaLogisticSection[];
    filters: LogisticFilter[];
}
type LogisticMode = 'active-provider' | 'passive-provider' | 'requester' | 'storage' | 'buffer';
interface LogisticSection {
    index: uint8;
    filters?: BlueprintLogisticFilter[];
    group?: string;
    /**
     * Defaults to 1.
     */
    multiplier?: float;
    /**
     * Defaults to true.
     */
    active?: boolean;
}
type LogisticSectionIndex = uint8;
interface LogisticSections {
    sections?: LogisticSection[];
    /**
     * Defaults to `false`.
     */
    trash_not_requested?: boolean;
}
interface LogisticsNetworkSupplyCounts {
    /**
     * Number of available items in the storage members.
     */
    storage: uint32;
    /**
     * Number of available items in the passive provider members.
     */
    'passive-provider': uint32;
    /**
     * Number of available items in the buffer members.
     */
    buffer: uint32;
    /**
     * Number of available items in the active provider members.
     */
    'active-provider': uint32;
}
interface LogisticsNetworkSupplyPoints {
    storage: LuaLogisticPoint[];
    'passive-provider': LuaLogisticPoint[];
    buffer: LuaLogisticPoint[];
    'active-provider': LuaLogisticPoint[];
}
interface BaseLuaEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityClonedEventFilter = BaseLuaEntityClonedEventFilter | LuaEntityClonedEventFilterGhostName | LuaEntityClonedEventFilterGhostType | LuaEntityClonedEventFilterName | LuaEntityClonedEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityClonedEventFilterGhostName extends BaseLuaEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityClonedEventFilterGhostType extends BaseLuaEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityClonedEventFilterName extends BaseLuaEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityClonedEventFilterType extends BaseLuaEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name' | 'original-damage-amount' | 'final-damage-amount' | 'damage-type' | 'final-health';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityDamagedEventFilter = BaseLuaEntityDamagedEventFilter | LuaEntityDamagedEventFilterDamageType | LuaEntityDamagedEventFilterFinalDamageAmount | LuaEntityDamagedEventFilterFinalHealth | LuaEntityDamagedEventFilterGhostName | LuaEntityDamagedEventFilterGhostType | LuaEntityDamagedEventFilterName | LuaEntityDamagedEventFilterOriginalDamageAmount | LuaEntityDamagedEventFilterType;
/**
 *
 * Applies to variant case `damage-type`
 */
interface LuaEntityDamagedEventFilterDamageType extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'damage-type';
    /**
     * A {@link LuaDamagePrototype | runtime:LuaDamagePrototype} name.
     */
    'type': string;
}
/**
 *
 * Applies to variant case `final-damage-amount`
 */
interface LuaEntityDamagedEventFilterFinalDamageAmount extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'final-damage-amount';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `final-health`
 */
interface LuaEntityDamagedEventFilterFinalHealth extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'final-health';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityDamagedEventFilterGhostName extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityDamagedEventFilterGhostType extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityDamagedEventFilterName extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `original-damage-amount`
 */
interface LuaEntityDamagedEventFilterOriginalDamageAmount extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'original-damage-amount';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityDamagedEventFilterType extends BaseLuaEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityDeconstructionCancelledEventFilter = BaseLuaEntityDeconstructionCancelledEventFilter | LuaEntityDeconstructionCancelledEventFilterGhostName | LuaEntityDeconstructionCancelledEventFilterGhostType | LuaEntityDeconstructionCancelledEventFilterName | LuaEntityDeconstructionCancelledEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityDeconstructionCancelledEventFilterGhostName extends BaseLuaEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityDeconstructionCancelledEventFilterGhostType extends BaseLuaEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityDeconstructionCancelledEventFilterName extends BaseLuaEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityDeconstructionCancelledEventFilterType extends BaseLuaEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name' | 'force';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityDiedEventFilter = BaseLuaEntityDiedEventFilter | LuaEntityDiedEventFilterForce | LuaEntityDiedEventFilterGhostName | LuaEntityDiedEventFilterGhostType | LuaEntityDiedEventFilterName | LuaEntityDiedEventFilterType;
/**
 *
 * Applies to variant case `force`
 */
interface LuaEntityDiedEventFilterForce extends BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'force';
    /**
     * The entity force
     */
    'force': string;
}
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityDiedEventFilterGhostName extends BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityDiedEventFilterGhostType extends BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityDiedEventFilterName extends BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityDiedEventFilterType extends BaseLuaEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityMarkedForDeconstructionEventFilter = BaseLuaEntityMarkedForDeconstructionEventFilter | LuaEntityMarkedForDeconstructionEventFilterGhostName | LuaEntityMarkedForDeconstructionEventFilterGhostType | LuaEntityMarkedForDeconstructionEventFilterName | LuaEntityMarkedForDeconstructionEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityMarkedForDeconstructionEventFilterGhostName extends BaseLuaEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityMarkedForDeconstructionEventFilterGhostType extends BaseLuaEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityMarkedForDeconstructionEventFilterName extends BaseLuaEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityMarkedForDeconstructionEventFilterType extends BaseLuaEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaEntityMarkedForUpgradeEventFilter = BaseLuaEntityMarkedForUpgradeEventFilter | LuaEntityMarkedForUpgradeEventFilterGhostName | LuaEntityMarkedForUpgradeEventFilterGhostType | LuaEntityMarkedForUpgradeEventFilterName | LuaEntityMarkedForUpgradeEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaEntityMarkedForUpgradeEventFilterGhostName extends BaseLuaEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaEntityMarkedForUpgradeEventFilterGhostType extends BaseLuaEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaEntityMarkedForUpgradeEventFilterName extends BaseLuaEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaEntityMarkedForUpgradeEventFilterType extends BaseLuaEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
/**
 * An event name may be specified in one of four ways.
 */
type LuaEventType = /**
 * Custom event prototype.
 */
LuaCustomEventPrototype | /**
 * Custom input prototype.
 */
LuaCustomInputPrototype | /**
 * Event identifier.
 */
defines.events | /**
 * Name of a built-in event, custom event prototype or custom input prototype.
 */
string;
/**
 * Any LuaObject listed on the {@link Classes | runtime:classes} page.
 */
type LuaObject = object;
interface BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name' | 'force';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPlatformBuiltEntityEventFilter = BaseLuaPlatformBuiltEntityEventFilter | LuaPlatformBuiltEntityEventFilterForce | LuaPlatformBuiltEntityEventFilterGhostName | LuaPlatformBuiltEntityEventFilterGhostType | LuaPlatformBuiltEntityEventFilterName | LuaPlatformBuiltEntityEventFilterType;
/**
 *
 * Applies to variant case `force`
 */
interface LuaPlatformBuiltEntityEventFilterForce extends BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'force';
    /**
     * The entity force
     */
    'force': string;
}
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPlatformBuiltEntityEventFilterGhostName extends BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPlatformBuiltEntityEventFilterGhostType extends BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPlatformBuiltEntityEventFilterName extends BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPlatformBuiltEntityEventFilterType extends BaseLuaPlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPlatformMinedEntityEventFilter = BaseLuaPlatformMinedEntityEventFilter | LuaPlatformMinedEntityEventFilterGhostName | LuaPlatformMinedEntityEventFilterGhostType | LuaPlatformMinedEntityEventFilterName | LuaPlatformMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPlatformMinedEntityEventFilterGhostName extends BaseLuaPlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPlatformMinedEntityEventFilterGhostType extends BaseLuaPlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPlatformMinedEntityEventFilterName extends BaseLuaPlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPlatformMinedEntityEventFilterType extends BaseLuaPlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name' | 'force';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPlayerBuiltEntityEventFilter = BaseLuaPlayerBuiltEntityEventFilter | LuaPlayerBuiltEntityEventFilterForce | LuaPlayerBuiltEntityEventFilterGhostName | LuaPlayerBuiltEntityEventFilterGhostType | LuaPlayerBuiltEntityEventFilterName | LuaPlayerBuiltEntityEventFilterType;
/**
 *
 * Applies to variant case `force`
 */
interface LuaPlayerBuiltEntityEventFilterForce extends BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'force';
    /**
     * The entity force
     */
    'force': string;
}
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPlayerBuiltEntityEventFilterGhostName extends BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPlayerBuiltEntityEventFilterGhostType extends BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPlayerBuiltEntityEventFilterName extends BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPlayerBuiltEntityEventFilterType extends BaseLuaPlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPlayerMinedEntityEventFilter = BaseLuaPlayerMinedEntityEventFilter | LuaPlayerMinedEntityEventFilterGhostName | LuaPlayerMinedEntityEventFilterGhostType | LuaPlayerMinedEntityEventFilterName | LuaPlayerMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPlayerMinedEntityEventFilterGhostName extends BaseLuaPlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPlayerMinedEntityEventFilterGhostType extends BaseLuaPlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPlayerMinedEntityEventFilterName extends BaseLuaPlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPlayerMinedEntityEventFilterType extends BaseLuaPlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPlayerRepairedEntityEventFilter = BaseLuaPlayerRepairedEntityEventFilter | LuaPlayerRepairedEntityEventFilterGhostName | LuaPlayerRepairedEntityEventFilterGhostType | LuaPlayerRepairedEntityEventFilterName | LuaPlayerRepairedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPlayerRepairedEntityEventFilterGhostName extends BaseLuaPlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPlayerRepairedEntityEventFilterGhostType extends BaseLuaPlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPlayerRepairedEntityEventFilterName extends BaseLuaPlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPlayerRepairedEntityEventFilterType extends BaseLuaPlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface LuaPostEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'type';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
interface BaseLuaPostSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPostSegmentedUnitDiedEventFilter = BaseLuaPostSegmentedUnitDiedEventFilter | LuaPostSegmentedUnitDiedEventFilterName;
/**
 *
 * Applies to variant case `name`
 */
interface LuaPostSegmentedUnitDiedEventFilterName extends BaseLuaPostSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
interface BaseLuaPreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPreGhostDeconstructedEventFilter = BaseLuaPreGhostDeconstructedEventFilter | LuaPreGhostDeconstructedEventFilterGhostName | LuaPreGhostDeconstructedEventFilterGhostType | LuaPreGhostDeconstructedEventFilterName | LuaPreGhostDeconstructedEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPreGhostDeconstructedEventFilterGhostName extends BaseLuaPreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPreGhostDeconstructedEventFilterGhostType extends BaseLuaPreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPreGhostDeconstructedEventFilterName extends BaseLuaPreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPreGhostDeconstructedEventFilterType extends BaseLuaPreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPreGhostUpgradedEventFilter = BaseLuaPreGhostUpgradedEventFilter | LuaPreGhostUpgradedEventFilterGhostName | LuaPreGhostUpgradedEventFilterGhostType | LuaPreGhostUpgradedEventFilterName | LuaPreGhostUpgradedEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPreGhostUpgradedEventFilterGhostName extends BaseLuaPreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPreGhostUpgradedEventFilterGhostType extends BaseLuaPreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPreGhostUpgradedEventFilterName extends BaseLuaPreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPreGhostUpgradedEventFilterType extends BaseLuaPreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPrePlatformMinedEntityEventFilter = BaseLuaPrePlatformMinedEntityEventFilter | LuaPrePlatformMinedEntityEventFilterGhostName | LuaPrePlatformMinedEntityEventFilterGhostType | LuaPrePlatformMinedEntityEventFilterName | LuaPrePlatformMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPrePlatformMinedEntityEventFilterGhostName extends BaseLuaPrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPrePlatformMinedEntityEventFilterGhostType extends BaseLuaPrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPrePlatformMinedEntityEventFilterName extends BaseLuaPrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPrePlatformMinedEntityEventFilterType extends BaseLuaPrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPrePlayerMinedEntityEventFilter = BaseLuaPrePlayerMinedEntityEventFilter | LuaPrePlayerMinedEntityEventFilterGhostName | LuaPrePlayerMinedEntityEventFilterGhostType | LuaPrePlayerMinedEntityEventFilterName | LuaPrePlayerMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPrePlayerMinedEntityEventFilterGhostName extends BaseLuaPrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPrePlayerMinedEntityEventFilterGhostType extends BaseLuaPrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPrePlayerMinedEntityEventFilterName extends BaseLuaPrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPrePlayerMinedEntityEventFilterType extends BaseLuaPrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaPreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaPreRobotMinedEntityEventFilter = BaseLuaPreRobotMinedEntityEventFilter | LuaPreRobotMinedEntityEventFilterGhostName | LuaPreRobotMinedEntityEventFilterGhostType | LuaPreRobotMinedEntityEventFilterName | LuaPreRobotMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaPreRobotMinedEntityEventFilterGhostName extends BaseLuaPreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaPreRobotMinedEntityEventFilterGhostType extends BaseLuaPreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaPreRobotMinedEntityEventFilterName extends BaseLuaPreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaPreRobotMinedEntityEventFilterType extends BaseLuaPreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name' | 'force';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaRobotBuiltEntityEventFilter = BaseLuaRobotBuiltEntityEventFilter | LuaRobotBuiltEntityEventFilterForce | LuaRobotBuiltEntityEventFilterGhostName | LuaRobotBuiltEntityEventFilterGhostType | LuaRobotBuiltEntityEventFilterName | LuaRobotBuiltEntityEventFilterType;
/**
 *
 * Applies to variant case `force`
 */
interface LuaRobotBuiltEntityEventFilterForce extends BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'force';
    /**
     * The entity force
     */
    'force': string;
}
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaRobotBuiltEntityEventFilterGhostName extends BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaRobotBuiltEntityEventFilterGhostType extends BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaRobotBuiltEntityEventFilterName extends BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaRobotBuiltEntityEventFilterType extends BaseLuaRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaRobotMinedEntityEventFilter = BaseLuaRobotMinedEntityEventFilter | LuaRobotMinedEntityEventFilterGhostName | LuaRobotMinedEntityEventFilterGhostType | LuaRobotMinedEntityEventFilterName | LuaRobotMinedEntityEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaRobotMinedEntityEventFilterGhostName extends BaseLuaRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaRobotMinedEntityEventFilterGhostType extends BaseLuaRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaRobotMinedEntityEventFilterName extends BaseLuaRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaRobotMinedEntityEventFilterType extends BaseLuaRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaScriptRaisedBuiltEventFilter = BaseLuaScriptRaisedBuiltEventFilter | LuaScriptRaisedBuiltEventFilterGhostName | LuaScriptRaisedBuiltEventFilterGhostType | LuaScriptRaisedBuiltEventFilterName | LuaScriptRaisedBuiltEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaScriptRaisedBuiltEventFilterGhostName extends BaseLuaScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaScriptRaisedBuiltEventFilterGhostType extends BaseLuaScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaScriptRaisedBuiltEventFilterName extends BaseLuaScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaScriptRaisedBuiltEventFilterType extends BaseLuaScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaScriptRaisedDestroyEventFilter = BaseLuaScriptRaisedDestroyEventFilter | LuaScriptRaisedDestroyEventFilterGhostName | LuaScriptRaisedDestroyEventFilterGhostType | LuaScriptRaisedDestroyEventFilterName | LuaScriptRaisedDestroyEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaScriptRaisedDestroyEventFilterGhostName extends BaseLuaScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaScriptRaisedDestroyEventFilterGhostType extends BaseLuaScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaScriptRaisedDestroyEventFilterName extends BaseLuaScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaScriptRaisedDestroyEventFilterType extends BaseLuaScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaScriptRaisedDestroySegmentedUnitEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaScriptRaisedDestroySegmentedUnitEventFilter = BaseLuaScriptRaisedDestroySegmentedUnitEventFilter | LuaScriptRaisedDestroySegmentedUnitEventFilterName;
/**
 *
 * Applies to variant case `name`
 */
interface LuaScriptRaisedDestroySegmentedUnitEventFilterName extends BaseLuaScriptRaisedDestroySegmentedUnitEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
interface BaseLuaScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaScriptRaisedReviveEventFilter = BaseLuaScriptRaisedReviveEventFilter | LuaScriptRaisedReviveEventFilterGhostName | LuaScriptRaisedReviveEventFilterGhostType | LuaScriptRaisedReviveEventFilterName | LuaScriptRaisedReviveEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaScriptRaisedReviveEventFilterGhostName extends BaseLuaScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaScriptRaisedReviveEventFilterGhostType extends BaseLuaScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaScriptRaisedReviveEventFilterName extends BaseLuaScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaScriptRaisedReviveEventFilterType extends BaseLuaScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaScriptRaisedTeleportedEventFilter = BaseLuaScriptRaisedTeleportedEventFilter | LuaScriptRaisedTeleportedEventFilterGhostName | LuaScriptRaisedTeleportedEventFilterGhostType | LuaScriptRaisedTeleportedEventFilterName | LuaScriptRaisedTeleportedEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaScriptRaisedTeleportedEventFilterGhostName extends BaseLuaScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaScriptRaisedTeleportedEventFilterGhostType extends BaseLuaScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaScriptRaisedTeleportedEventFilterName extends BaseLuaScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaScriptRaisedTeleportedEventFilterType extends BaseLuaScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaSectorScannedEventFilter = BaseLuaSectorScannedEventFilter | LuaSectorScannedEventFilterGhostName | LuaSectorScannedEventFilterGhostType | LuaSectorScannedEventFilterName | LuaSectorScannedEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaSectorScannedEventFilterGhostName extends BaseLuaSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaSectorScannedEventFilterGhostType extends BaseLuaSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaSectorScannedEventFilterName extends BaseLuaSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaSectorScannedEventFilterType extends BaseLuaSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
interface BaseLuaSegmentedUnitCreatedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'name' | 'cause';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaSegmentedUnitCreatedEventFilter = BaseLuaSegmentedUnitCreatedEventFilter | LuaSegmentedUnitCreatedEventFilterCause | LuaSegmentedUnitCreatedEventFilterName;
/**
 *
 * Applies to variant case `cause`
 */
interface LuaSegmentedUnitCreatedEventFilterCause extends BaseLuaSegmentedUnitCreatedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'cause';
    /**
     * The cause of the event.
     */
    'cause': defines.segmented_unit_created_cause;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaSegmentedUnitCreatedEventFilterName extends BaseLuaSegmentedUnitCreatedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
interface BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'name' | 'original-damage-amount' | 'final-damage-amount' | 'damage-type' | 'final-health';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaSegmentedUnitDamagedEventFilter = BaseLuaSegmentedUnitDamagedEventFilter | LuaSegmentedUnitDamagedEventFilterDamageType | LuaSegmentedUnitDamagedEventFilterFinalDamageAmount | LuaSegmentedUnitDamagedEventFilterFinalHealth | LuaSegmentedUnitDamagedEventFilterName | LuaSegmentedUnitDamagedEventFilterOriginalDamageAmount;
/**
 *
 * Applies to variant case `damage-type`
 */
interface LuaSegmentedUnitDamagedEventFilterDamageType extends BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'damage-type';
    /**
     * A {@link LuaDamagePrototype | runtime:LuaDamagePrototype} name.
     */
    'type': string;
}
/**
 *
 * Applies to variant case `final-damage-amount`
 */
interface LuaSegmentedUnitDamagedEventFilterFinalDamageAmount extends BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'final-damage-amount';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `final-health`
 */
interface LuaSegmentedUnitDamagedEventFilterFinalHealth extends BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'final-health';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaSegmentedUnitDamagedEventFilterName extends BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `original-damage-amount`
 */
interface LuaSegmentedUnitDamagedEventFilterOriginalDamageAmount extends BaseLuaSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'original-damage-amount';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
interface BaseLuaSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaSegmentedUnitDiedEventFilter = BaseLuaSegmentedUnitDiedEventFilter | LuaSegmentedUnitDiedEventFilterName;
/**
 *
 * Applies to variant case `name`
 */
interface LuaSegmentedUnitDiedEventFilterName extends BaseLuaSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
interface BaseLuaUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    filter: 'ghost' | 'rail' | 'rail-signal' | 'rolling-stock' | 'robot-with-logistics-interface' | 'vehicle' | 'turret' | 'crafting-machine' | 'wall-connectable' | 'transport-belt-connectable' | 'circuit-network-connectable' | 'type' | 'name' | 'ghost_type' | 'ghost_name';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type LuaUpgradeCancelledEventFilter = BaseLuaUpgradeCancelledEventFilter | LuaUpgradeCancelledEventFilterGhostName | LuaUpgradeCancelledEventFilterGhostType | LuaUpgradeCancelledEventFilterName | LuaUpgradeCancelledEventFilterType;
/**
 *
 * Applies to variant case `ghost_name`
 */
interface LuaUpgradeCancelledEventFilterGhostName extends BaseLuaUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_name';
    /**
     * The ghost prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `ghost_type`
 */
interface LuaUpgradeCancelledEventFilterGhostType extends BaseLuaUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'ghost_type';
    /**
     * The ghost prototype type
     */
    'type': string;
}
/**
 *
 * Applies to variant case `name`
 */
interface LuaUpgradeCancelledEventFilterName extends BaseLuaUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'name';
    /**
     * The prototype name
     */
    'name': string;
}
/**
 *
 * Applies to variant case `type`
 */
interface LuaUpgradeCancelledEventFilterType extends BaseLuaUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type
     */
    'type': string;
}
/**
 * A standard table containing all {@link MapSettings | runtime:MapSettings} attributes plus an additional table that contains all {@link DifficultySettings | runtime:DifficultySettings} properties.
 */
interface MapAndDifficultySettings {
    pollution: PollutionMapSettings;
    enemy_evolution: EnemyEvolutionMapSettings;
    enemy_expansion: EnemyExpansionMapSettings;
    unit_group: UnitGroupMapSettings;
    path_finder: PathFinderMapSettings;
    asteroids: AsteroidMapSettings;
    /**
     * If a behavior fails this many times, the enemy (or enemy group) is destroyed. This solves biters getting stuck within their own base.
     */
    max_failed_behavior_count: uint32;
    difficulty_settings: MapDifficultySettings;
}
interface MapDifficultySettings {
    /**
     * A value in range [0.001, 100000].
     */
    technology_price_multiplier: double;
    /**
     * A value in range [0.01, 100].
     */
    spoil_time_modifier: double;
}
interface MapEditorSetting {
    position?: MapPosition;
    inventory_size: ItemStackIndex;
    gun_inventory_size: ItemStackIndex;
    /**
     * Must be >= 0.34375.
     */
    movement_speed: double;
    /**
     * Must be >= 0.34375.
     */
    base_movement_speed: double;
    item_pickup_distance: double;
    loot_pickup_distance: double;
    mining_speed: double;
    enable_flash_light: boolean;
    adjust_speed_based_off_zoom: boolean;
    render_as_day: boolean;
    instant_blueprint_building: boolean;
    instant_deconstruction: boolean;
    instant_upgrading: boolean;
    instant_rail_planner: boolean;
    show_status_icons: boolean;
    show_hidden_entities: boolean;
    show_entity_tags: boolean;
    show_entity_health_bars: boolean;
    show_additional_entity_info_gui: boolean;
    generate_neighbor_chunks: boolean;
    fill_built_entity_energy_buffers: boolean;
    show_character_tab_in_controller_gui: boolean;
    show_infinity_filters_in_controller_gui: boolean;
    placed_corpses_never_expire: boolean;
    ignore_tile_conditions: boolean;
}
/**
 * The data that can be extracted from a map exchange string, as a plain table.
 */
interface MapExchangeStringData {
    map_settings: MapAndDifficultySettings;
    map_gen_settings: MapGenSettings;
}
interface MapGenPreset {
    /**
     * The string used to alphabetically sort the presets. It is a simple string that has no additional semantic meaning.
     */
    order: string;
    /**
     * Whether this is the preset that is selected by default.
     */
    default?: boolean;
    basic_settings?: MapGenSettings;
    advanced_settings?: AdvancedMapGenSettings;
}
/**
 * When reading MapGenSettings, all properties will always be present, but they can be omitted when writing.
 * @example ```
-- Assuming a NamedNoiseExpression with the name "my-alternate-grass1-probability" is defined...
local surface = game.player.surface
local mgs = surface.map_gen_settings
mgs.property_expression_names["tile:grass1:probability"] = "my-alternate-grass1-probability"
surface.map_gen_settings = mgs
-- ...would override the probability of grass1 being placed at any given point on the current surface.
```
 * @example ```
-- To make there be no deep water on (newly generated chunks) a surface
local surface = game.player.surface
local mgs = surface.map_gen_settings
mgs.property_expression_names["tile:deepwater:probability"] = -1000
surface.map_gen_settings = mgs
-- This does not require a NamedNoiseExpression to be defined, since literal numbers (and strings naming literal
-- numbers, e.g. `"123"`) are understood to stand for constant value expressions.
```
 */
interface MapGenSettings {
    /**
     * Indexed by autoplace control prototype name.
     */
    autoplace_controls?: Record<string, AutoplaceControl>;
    /**
     * Whether undefined `autoplace_controls` should fall back to the default controls or not. Defaults to `true`.
     */
    default_enable_all_autoplace_controls?: boolean;
    /**
     * Each setting in this dictionary maps the string type to the settings for that type.
     */
    autoplace_settings?: Record<'entity' | 'tile' | 'decorative', AutoplaceSettings>;
    /**
     * ) The random seed used to generated this map.
     */
    seed?: uint32;
    /**
     * ) Width in tiles. If `0`, the map has 'infinite' width, with the actual limitation being one million tiles in each direction from the center.
     */
    width?: uint32;
    /**
     * Height in tiles. If `0`, the map has 'infinite' height, with the actual limitation being one million tiles in each direction from the center.
     */
    height?: uint32;
    /**
     * Size of the starting area. Defaults to `1`.
     */
    starting_area?: MapGenSize;
    /**
     * Positions of the starting areas.
     */
    starting_points?: MapPosition[];
    /**
     * Whether enemy creatures will not attack unless the player first attacks them.
     */
    peaceful_mode?: boolean;
    /**
     * Whether enemy creatures will not naturally spawn from spawners, map gen, or trigger effects.
     */
    no_enemies_mode?: boolean;
    /**
     * Overrides for tile property value generators.
     */
    property_expression_names?: PropertyExpressionNames;
    /**
     * Inline noise expression overrides for tile property value generators. Unlike `property_expression_names`, values are parsed as full noise expressions. Takes precedence over `property_expression_names`.
     */
    property_expressions?: Record<string, string>;
    /**
     * Map generation settings for entities of the type "cliff".
     */
    cliff_settings?: CliffPlacementSettings;
    territory_settings?: TerritorySettings;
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
    position: MapLocation;
    direction: defines.direction;
}
/**
 * Coordinates on a surface, for example of an entity. MapPositions may be specified either as a dictionary with `x`, `y` as keys, or simply as an array with two elements. When reading this is always a dictionary.
 *
 * The coordinates are saved as a fixed-size 32 bit integer, with 8 bits reserved for decimal precision, meaning the smallest value step is `1/2^8 = 0.00390625` tiles.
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
 * Various game-related settings. Updating any of the attributes will immediately take effect in the game engine.
 * @example ```
-- Increase the number of short paths the pathfinder can cache.
game.map_settings.path_finder.short_cache_size = 15
```
 */
interface MapSettings {
    asteroids: AsteroidMapSettings;
    enemy_evolution: EnemyEvolutionMapSettings;
    enemy_expansion: EnemyExpansionMapSettings;
    /**
     * If a behavior fails this many times, the enemy (or enemy group) is destroyed. This solves biters getting stuck within their own base.
     */
    max_failed_behavior_count: uint32;
    path_finder: PathFinderMapSettings;
    pollution: PollutionMapSettings;
    unit_group: UnitGroupMapSettings;
}
/**
 * `math.huge` represents the maximum possible tick.
 */
type MapTick = uint64;
/**
 * What is shown in the map view. If a field is not given, that setting will not be changed.
 */
interface MapViewSettings {
    'show-logistic-network'?: boolean;
    'show-electric-network'?: boolean;
    'show-turret-range'?: boolean;
    'show-pollution'?: boolean;
    'show-networkless-logistic-members'?: boolean;
    'show-train-station-names'?: boolean;
    'show-player-names'?: boolean;
    'show-tags'?: boolean;
    'show-worker-robots'?: boolean;
    'show-rail-signal-states'?: boolean;
    'show-recipe-icons'?: boolean;
    'show-pipelines'?: boolean;
    'show-non-standard-map-info'?: boolean;
}
interface MarketIngredient {
    /**
     * Prototype name of the required item.
     */
    name: string;
    /**
     * Normal quality will be used if not specified.
     */
    quality?: string;
    /**
     * Count of the item. Cannot be 0.
     */
    count: ItemCountType;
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
interface MineableProperties {
    /**
     * Is this entity mineable at all?
     */
    minable: boolean;
    /**
     * Energy required to mine an entity.
     */
    mining_time: double;
    transfer_entity_health_to_products: boolean;
    /**
     * Prototype name of the particle produced when mining this entity. Will only be present if this entity produces any particle during mining.
     */
    mining_particle?: string;
    /**
     * Products obtained by mining this entity.
     */
    products?: Product[];
    /**
     * The required fluid amount if any.
     */
    fluid_amount?: double;
    /**
     * The prototype name of the required fluid if any.
     */
    required_fluid?: string;
    /**
     * The mining trigger if any.
     */
    mining_trigger?: TriggerItem[];
}
interface MiningDrillBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    circuit_read_resources: boolean;
    circuit_resource_read_mode: defines.control_behavior.mining_drill.resource_read_mode;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface ModChangeData {
    /**
     * Old version of the mod. `nil` if the mod wasn't previously present (i.e. it was just added).
     */
    old_version?: string;
    /**
     * New version of the mod. `nil` if the mod is no longer present (i.e. it was just removed).
     */
    new_version?: string;
}
interface ModSetting {
    /**
     * The value of the mod setting. The type depends on the kind of setting.
     */
    value: int32 | double | boolean | string | Color;
}
interface BaseModSettingPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'type' | 'mod' | 'setting-type';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type ModSettingPrototypeFilter = BaseModSettingPrototypeFilter | ModSettingPrototypeFilterMod | ModSettingPrototypeFilterSettingType | ModSettingPrototypeFilterType;
/**
 *
 * Applies to variant case `mod`
 */
interface ModSettingPrototypeFilterMod extends BaseModSettingPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'mod';
    /**
     * The mod name
     */
    'mod': string;
}
/**
 *
 * Applies to variant case `setting-type`
 */
interface ModSettingPrototypeFilterSettingType extends BaseModSettingPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'setting-type';
    /**
     * The setting scope type.
     */
    'type': 'startup' | 'runtime-global' | 'runtime-per-user';
}
/**
 *
 * Applies to variant case `type`
 */
interface ModSettingPrototypeFilterType extends BaseModSettingPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
/**
 * Used by {@link TechnologyModifier | runtime:TechnologyModifier}.
 */
type ModifierType = 'inserter-stack-size-bonus' | 'bulk-inserter-capacity-bonus' | 'laboratory-speed' | 'character-logistic-trash-slots' | 'maximum-following-robots-count' | 'worker-robot-speed' | 'worker-robot-storage' | 'turret-attack' | 'ammo-damage' | 'give-item' | 'gun-speed' | 'unlock-recipe' | 'character-crafting-speed' | 'character-mining-speed' | 'character-running-speed' | 'character-build-distance' | 'character-item-drop-distance' | 'character-reach-distance' | 'character-resource-reach-distance' | 'character-item-pickup-distance' | 'character-loot-pickup-distance' | 'character-inventory-slots-bonus' | 'deconstruction-time-to-live' | 'max-failed-attempts-per-tick-per-construction-queue' | 'max-successful-attempts-per-tick-per-construction-queue' | 'character-health-bonus' | 'mining-drill-productivity-bonus' | 'train-braking-force-bonus' | 'worker-robot-battery' | 'laboratory-productivity' | 'follower-robot-lifetime' | 'artillery-range' | 'nothing' | 'character-logistic-requests' | 'unlock-space-location' | 'unlock-quality' | 'unlock-space-platforms' | 'unlock-circuit-network' | 'cargo-landing-pad-count' | 'max-cargo-bay-unloading-distance' | 'change-recipe-productivity' | 'cliff-deconstruction-enabled' | 'mining-with-fluid' | 'rail-support-on-deep-oil-ocean' | 'rail-planner-allow-elevated-rails' | 'beacon-distribution' | 'create-ghost-on-entity-death' | 'belt-stack-size-bonus' | 'vehicle-logistics' | 'unlock-logistic-network' | 'unlock-travel-to-space-platforms';
type MouseButtonFlags = ('left' | 'right' | /**
 * Sets both `"left"` and `"right"` flags.
 */
'left-and-right' | 'middle' | 'button-4' | 'button-5' | 'button-6' | 'button-7' | 'button-8' | 'button-9')[];
interface NeighbourConnectable {
    affected_by_direction: boolean;
    neighbour_search_distance: float;
    connections: NeighbourConnectableConnectionDefinition[];
}
interface NeighbourConnectableConnection {
    position: MapPosition;
    direction: defines.direction;
    /**
     * Entity to which this connection is connected to, if any.
     */
    target?: LuaEntity;
    /**
     * Whether connected entity is real or ghost.
     */
    target_real?: boolean;
    /**
     * If multiple connections are connected to the same target, only one connection is marked as first and provides neighbour bonuses.
     */
    first?: boolean;
}
interface NeighbourConnectableConnectionDefinition {
    location: MapLocation;
    category: string;
    neighbour_category: string[];
}
/**
 * The string representation of a noise expression. More detailed information is found on the {@link prototype docs | prototype:NamedNoiseExpression}.
 */
type NoiseExpressionSourceString = string;
interface NthTickEventData {
    /**
     * The tick during which the event happened.
     */
    tick: MapTick;
    /**
     * The nth tick this handler was registered to.
     */
    nth_tick: MapTick;
}
/**
 * A single offer on a market entity.
 */
interface Offer {
    /**
     * List of prices.
     */
    price?: MarketIngredient[];
    /**
     * The action that will take place when a player accepts the offer. Usually a `"give-item"` modifier.
     */
    offer: TechnologyModifier;
}
interface OldTileAndPosition {
    old_tile: LuaTilePrototype;
    position: TilePosition;
}
interface OrientedCliffPrototypeSet {
    west_to_east: BoundingBox;
    north_to_south: BoundingBox;
    east_to_west: BoundingBox;
    south_to_north: BoundingBox;
    west_to_north: BoundingBox;
    north_to_east: BoundingBox;
    east_to_south: BoundingBox;
    south_to_west: BoundingBox;
    west_to_south: BoundingBox;
    north_to_west: BoundingBox;
    east_to_north: BoundingBox;
    south_to_east: BoundingBox;
    west_to_none: BoundingBox;
    none_to_east: BoundingBox;
    north_to_none: BoundingBox;
    none_to_south: BoundingBox;
    east_to_none: BoundingBox;
    none_to_west: BoundingBox;
    south_to_none: BoundingBox;
    none_to_north: BoundingBox;
}
/**
 * A particle prototype may be specified in one of two ways.
 */
type ParticleID = /**
 * The particle prototype.
 */
LuaParticlePrototype | /**
 * The prototype name.
 */
string;
interface PathFinderMapSettings {
    /**
     * The pathfinder performs a step of the backward search every `fwd2bwd_ratio`'th step. The minimum allowed value is `2`, which means symmetric search. The default value is `5`.
     */
    fwd2bwd_ratio: uint32;
    /**
     * When looking at which node to check next, their heuristic value is multiplied by this ratio. The higher it is, the more the search is directed straight at the goal. Defaults to `2`.
     */
    goal_pressure_ratio: double;
    /**
     * Whether to cache paths at all. Defaults to `true`.
     */
    use_path_cache: boolean;
    /**
     * The maximum number of nodes that are expanded per tick. Defaults to `1 000`.
     */
    max_steps_worked_per_tick: double;
    /**
     * The maximum amount of work each pathfinding job is allowed to do per tick. Defaults to `8 000`.
     */
    max_work_done_per_tick: uint32;
    /**
     * Number of elements in the short cache. Defaults to `5`.
     */
    short_cache_size: uint32;
    /**
     * Number of elements in the long cache. Defaults to `25`.
     */
    long_cache_size: uint32;
    /**
     * The minimal distance to the goal in tiles required to be searched in the short path cache. Defaults to `10`.
     */
    short_cache_min_cacheable_distance: double;
    /**
     * The minimal number of nodes required to be searched in the short path cache. Defaults to `50`.
     */
    short_cache_min_algo_steps_to_cache: uint32;
    /**
     * The minimal distance to the goal in tiles required to be searched in the long path cache. Defaults to `30`.
     */
    long_cache_min_cacheable_distance: double;
    /**
     * When looking for a connection to a cached path, search at most for this number of steps times the original estimate. Defaults to `100`.
     */
    cache_max_connect_to_cache_steps_multiplier: uint32;
    /**
     * When looking for a path from cache, make sure it doesn't start too far from the requested start in relative terms. Defaults to `0.2`.
     */
    cache_accept_path_start_distance_ratio: double;
    /**
     * When looking for a path from cache, make sure it doesn't end too far from the requested end in relative terms. This is typically more lenient than the start ratio since the end target could be moving. Defaults to `0.15`.
     */
    cache_accept_path_end_distance_ratio: double;
    /**
     * Same principle as `cache_accept_path_start_distance_ratio`, but used for negative cache queries. Defaults to `0.3`.
     */
    negative_cache_accept_path_start_distance_ratio: double;
    /**
     * Same principle as `cache_accept_path_end_distance_ratio`, but used for negative cache queries. Defaults to `0.3`.
     */
    negative_cache_accept_path_end_distance_ratio: double;
    /**
     * When assigning a rating to the best path, this multiplier times start distances is considered. Defaults to `10`.
     */
    cache_path_start_distance_rating_multiplier: double;
    /**
     * When assigning a rating to the best path, this multiplier times end distances is considered. This value is typically higher than the start multiplier as this results in better end path quality. Defaults to `20`.
     */
    cache_path_end_distance_rating_multiplier: double;
    /**
     * A penalty that is applied for another unit that is on the way to the goal. This is mainly relevant for situations where a group of units has arrived at the target they are supposed to attack, making units further back circle around to reach the target. Defaults to `30`.
     */
    stale_enemy_with_same_destination_collision_penalty: double;
    /**
     * The distance in tiles after which other moving units are not considered for pathfinding. Defaults to `5`.
     */
    ignore_moving_enemy_collision_distance: double;
    /**
     * A penalty that is applied for another unit that is too close and either not moving or has a different goal. Defaults to `30`.
     */
    enemy_with_different_destination_collision_penalty: double;
    /**
     * The general collision penalty with other units. Defaults to `10`.
     */
    general_entity_collision_penalty: double;
    /**
     * The collision penalty for positions that require the destruction of an entity to get to. Defaults to `3`.
     */
    general_entity_subsequent_collision_penalty: double;
    /**
     * The collision penalty for collisions in the extended bounding box but outside the entity's actual bounding box. Defaults to `3`.
     */
    extended_collision_penalty: double;
    /**
     * The amount of path finder requests accepted per tick regardless of the requested path's length. Defaults to `10`.
     */
    max_clients_to_accept_any_new_request: uint32;
    /**
     * When the `max_clients_to_accept_any_new_request` amount is exhausted, only path finder requests with a short estimate will be accepted until this amount (per tick) is reached. Defaults to `100`.
     */
    max_clients_to_accept_short_new_request: uint32;
    /**
     * The maximum direct distance in tiles before a request is no longer considered short. Defaults to `100`.
     */
    direct_distance_to_consider_short_request: uint32;
    /**
     * The maximum amount of nodes a short request will traverse before being rescheduled as a long request. Defaults to `1000`.
     */
    short_request_max_steps: uint32;
    /**
     * The amount of steps that are allocated to short requests each tick, as a percentage of all available steps. Defaults to `0.5`, or 50%.
     */
    short_request_ratio: double;
    /**
     * The minimum amount of steps that are guaranteed to be performed for every request. Defaults to `2000`.
     */
    min_steps_to_check_path_find_termination: uint32;
    /**
     * If the actual amount of steps is higher than the initial estimate by this factor, pathfinding is terminated. Defaults to `2000.0`.
     */
    start_to_goal_cost_multiplier_to_terminate_path_find: double;
    /**
     * The thresholds of waiting clients after each of which the per-tick work limit will be increased by the corresponding value in `overload_multipliers`. This is to avoid clients having to wait too long. Must have the same number of elements as `overload_multipliers`. Defaults to `{0, 100, 500}`.
     */
    overload_levels: uint32[];
    /**
     * The multipliers to the amount of per-tick work applied after the corresponding thresholds in `overload_levels` have been reached. Must have the same number of elements as `overload_multipliers`. Defaults to `{2, 3, 4}`.
     */
    overload_multipliers: double[];
    /**
     * The delay in ticks between decrementing the score of all paths in the negative cache by one. Defaults to `20`.
     */
    negative_path_cache_delay_interval: uint32;
}
interface PathfinderFlags {
    /**
     * Allows pathing through friendly entities. Defaults to `false`.
     */
    allow_destroy_friendly_entities?: boolean;
    /**
     * Allows the pathfinder to path through entities of the same force. Defaults to `false`.
     */
    allow_paths_through_own_entities?: boolean;
    /**
     * Enables path caching. This can be more efficient, but might fail to respond to changes in the environment. Defaults to `true`.
     */
    cache?: boolean;
    /**
     * Makes the pathfinder try to path in straight lines. Defaults to `false`.
     */
    prefer_straight_paths?: boolean;
    /**
     * Sets lower priority on the path request, meaning it might take longer to find a path at the expense of speeding up others. Defaults to `false`.
     */
    low_priority?: boolean;
    /**
     * Makes the pathfinder not break in the middle of processing this pathfind, no matter how much work is needed. Defaults to `false`.
     */
    no_break?: boolean;
}
interface PathfinderWaypoint {
    /**
     * The position of the waypoint on its surface.
     */
    position: MapPosition;
    /**
     * `true` if the path from the previous waypoint to this one goes through an entity that must be destroyed.
     */
    needs_destroy_to_reach: boolean;
}
interface PerceivedPerformance {
    minimum: double;
    maximum: double;
    performance_to_activity_rate: double;
}
/**
 * A single pipe connection for a given fluidbox.
 */
interface PipeConnection {
    flow_direction: FluidFlowDirection;
    connection_type: PipeConnectionType;
    /**
     * The absolute position of this connection within the entity.
     */
    position: MapPosition;
    /**
     * The absolute position of the connection's intended target.
     */
    target_position: MapPosition;
    /**
     * The connected fluidbox, if any.
     */
    target?: LuaEntity;
    /**
     * The index of the target fluidbox, if any.
     */
    target_fluidbox_index?: uint32;
    /**
     * The index of the target fluidbox pipe connection, if any.
     */
    target_pipe_connection_index?: uint32;
}
interface PipeConnectionDefinition {
    connection_type: PipeConnectionType;
    /**
     * The 4 cardinal direction connection points for this pipe.
     */
    positions: MapPosition[];
    /**
     * The maximum tile distance this underground connection can connect.
     */
    max_underground_distance?: uint32;
    flow_direction: FluidFlowDirection;
    direction: defines.direction;
    connection_category: string[];
    hide_connection_info: boolean;
    /**
     * Only provided if `connection_type` is `"linked"`.
     */
    linked_connection_id?: uint32;
    /**
     * Only provided if different from `direction`.
     */
    alt_direction?: defines.direction;
    /**
     * Only provided if different from first position inside of `positions`.
     */
    alt_position?: MapPosition;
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
type PipetteID = LuaEntityPrototype | LuaEquipmentPrototype | LuaFluidPrototype | LuaItemPrototype | LuaRecipePrototype | LuaSpaceLocationPrototype | LuaTilePrototype | LuaVirtualSignalPrototype;
interface PlaceAsTileResult {
    /**
     * The tile prototype.
     */
    result: LuaTilePrototype;
    condition_size: uint32;
    condition: CollisionMask;
    invert: boolean;
    tile_condition: LuaTilePrototype[];
}
interface PlatformBackdrop {
    position: Vector;
    radius: float;
    rotation_seconds: float;
    planet_axis: Vector;
    planet_axis_deviation_amplitude: Vector;
    planet_axis_deviation_seconds: Vector;
    parallax_strength: Vector;
    flight_approach_speed: float;
    emission_scales_with_shadow: boolean;
    hero_clouds_are_emissive: boolean;
    atmosphere_thickness: float;
    atmosphere_color: Color;
    specular_color: Color;
    light_color: Color;
    light_direction: Vector3D;
    atmosphere_ray_light_color_1: Color;
    atmosphere_ray_light_color_2: Color;
    surface_normal_intensity: float;
    cloud_normal_intensity: float;
    specular_intensity: float;
    cloudiness: float;
    emission_scalar: float;
    light_radius: float;
    light_intensity_contrast: float;
    surface_vertical_offset: float;
    cloud_vertical_offset: float;
    cloud_flow_intensity: float;
    cloud_flow_seconds: float;
    cloud_panning_rate: float;
    hero_clouds: PlatformBackdropHeroCloud[];
}
interface PlatformBackdropHeroCloud {
    sprite_index: uint8;
    rotation_speed: float;
    rotate_with_planet: boolean;
    size: Vector;
    positions: Vector[];
    starting_frame_offset: uint16;
    rotation_deviation: float;
    position_deviation: Vector;
    projection_style: 'none' | 'front-only' | 'front-and-back' | 'front-and-back-inverted';
}
interface PlatformSchedule {
    /**
     * Index of the currently active record
     */
    current: uint32;
    records: ScheduleRecord[];
}
interface PlayMusicSpecification {
    /**
     * The name of ambient sound to play.
     */
    name: string;
    /**
     * Skip the natural pause between music tracks. If there is currently a track playing, this has no effect. Defaults to `false`.
     */
    skip_natural_pause?: boolean;
    /**
     * Don't transition from this music track on surface change. Defaults to `false`.
     */
    dont_transition_from?: boolean;
    /**
     * Number of ticks for the music transition delay.
     */
    delay_duration?: uint32;
    /**
     * Number of ticks for the music transition fade out.
     */
    fade_out_duration?: uint32;
    /**
     * Number of ticks for the music transition pause.
     */
    pause_duration?: uint32;
    /**
     * Number of ticks for the music transition fade in.
     */
    fade_in_duration?: uint32;
}
interface PlaySoundSpecification {
    /**
     * The sound to play.
     */
    path: SoundPath;
    /**
     * Where the sound should be played. If not given, it's played globally on the player's controller's surface.
     */
    position?: MapPosition;
    /**
     * The volume of the sound to play. Must be between 0 and 1 inclusive.
     */
    volume_modifier?: double;
    /**
     * The volume mixer to play the sound through. Defaults to the default mixer for the given sound type.
     */
    override_sound_type?: SoundType;
}
interface PlayerColorData {
    name: string;
    player_color: Color;
    chat_color: Color;
}
/**
 * A player may be specified in one of three ways.
 */
type PlayerIdentification = /**
 * The player index.
 */
uint32 | /**
 * The player name.
 */
string | /**
 * A reference to {@link LuaPlayer | runtime:LuaPlayer} may be passed directly.
 */
LuaPlayer;
interface Pollutant {
    /**
     * If nil, pollution is disabled.
     */
    pollutant?: LuaAirbornePollutantPrototype;
}
/**
 * These values are for the time frame of one second (60 ticks).
 */
interface PollutionMapSettings {
    /**
     * Whether pollution is enabled at all.
     */
    enabled: boolean;
    /**
     * The amount that is diffused to a neighboring chunk (possibly repeated for other directions as well). Defaults to `0.02`.
     */
    diffusion_ratio: double;
    /**
     * The amount of PUs that need to be in a chunk for it to start diffusing. Defaults to `15`.
     */
    min_to_diffuse: double;
    /**
     * The amount of pollution eaten by a chunk's tiles as a percentage of 1. Also known as absorption modifier. Defaults to `1`.
     */
    ageing: double;
    /**
     * Any amount of pollution larger than this value is visualized as this value instead. Defaults to `150`.
     */
    expected_max_per_chunk: double;
    /**
     * Any amount of pollution smaller than this value (but bigger than zero) is visualized as this value instead. Defaults to `50`.
     */
    min_to_show_per_chunk: double;
    /**
     * Defaults to `60`.
     */
    min_pollution_to_damage_trees: double;
    /**
     * Defaults to `150`.
     */
    pollution_with_max_forest_damage: double;
    /**
     * Defaults to `50`.
     */
    pollution_per_tree_damage: double;
    /**
     * Defaults to `10`.
     */
    pollution_restored_per_tree_damage: double;
    /**
     * Defaults to `1`.
     */
    enemy_attack_pollution_consumption_modifier: double;
}
/**
 * Information about an individual segment in a segmented unit when the unit died.
 */
interface PostSegmentDiedData {
    /**
     * The segment's position when the unit died, if it had one.
     */
    position?: MapPosition;
    /**
     * The segment's orientation when the unit died, if it had one.
     */
    orientation?: RealOrientation;
}
interface PrintSettings {
    /**
     * Color of the message to print. Defaults to white.
     */
    color?: Color;
    /**
     * If a sound should be emitted for this message. Defaults to `defines.print_sound.use_player_settings`.
     */
    sound?: defines.print_sound;
    /**
     * Condition when to skip adding message. Defaults to `defines.print_skip.if_redundant`.
     */
    skip?: defines.print_skip;
    /**
     * The sound to play. If not given, {@link UtilitySounds::console_message | prototype:UtilitySounds::console_message} will be used instead.
     */
    sound_path?: SoundPath;
    /**
     * The volume of the sound to play. Must be between 0 and 1 inclusive. Defaults to 1.
     */
    volume_modifier?: float;
    /**
     * If set to false, message will not be part of game state and will disappear from output console after save-load. Defaults to `true`.
     */
    game_state?: boolean;
}
/**
 * The name of a {@link ProcessionPrototype | prototype:ProcessionPrototype}.
 */
type ProcessionID = string;
interface ProcessionSet {
    arrival: ProcessionID[];
    departure: ProcessionID[];
}
interface ProcessionTimeline {
    duration: MapTick;
    special_action_tick: MapTick;
    draw_switch_tick: MapTick;
    intermezzo_min_duration: MapTick;
    intermezzo_max_duration: MapTick;
}
/**
 * Returns one of the subtypes, depending on the value of `type`.
 * @example ```
-- Products of the "steel-chest" recipe (an array of Product)
{{type="item", name="steel-chest", amount=1}}
```
 * @example ```
-- Products of the "advanced-oil-processing" recipe
{
  {type = "fluid", name = "heavy-oil", amount = 25},
  {type = "fluid", name = "light-oil", amount = 45},
  {type = "fluid", name = "petroleum-gas", amount = 55}
}
```
 * @example ```
-- What a custom recipe would look like that had a probability of 0.5 to return a
-- minimum amount of 1 and a maximum amount of 5
{{type="item", name="custom-item", independent_probability=0.5, amount_min=1, amount_max=5}}
```
 */
type Product = /**
 * Returned when the `type` is `"item"`.
 */
ItemProduct | /**
 * Returned when the `type` is `"fluid"`.
 */
FluidProduct;
/**
 * Specifies how the entity will utilize this fluidbox. `input-output` should only be used for boilers in fluid heating mode.
 */
type ProductionType = 'none' | 'input' | 'input-output' | 'output';
interface ProgrammableSpeakerAlertParameters {
    show_alert: boolean;
    show_on_map: boolean;
    icon_signal_id: SignalID;
    alert_message: string;
}
interface ProgrammableSpeakerBlueprintControlBehavior {
    circuit_condition: CircuitCondition;
    circuit_parameters: ProgrammableSpeakerCircuitParameters;
}
interface ProgrammableSpeakerCircuitParameters {
    signal_value_is_pitch: boolean;
    stop_playing_sounds: boolean;
    instrument_id: uint32;
    note_id: uint32;
}
interface ProgrammableSpeakerInstrument {
    name: string;
    notes: string[];
}
interface ProgrammableSpeakerParameters {
    playback_volume: float;
    playback_mode: ProgrammableSpeakerPlaybackMode;
    allow_polyphony: boolean;
    volume_controlled_by_signal: boolean;
    volume_signal_id: SignalID;
}
/**
 * Specifies from where the programmable speaker's sound will be heard.
 */
type ProgrammableSpeakerPlaybackMode = /**
 * The sound can be heard within the audible range around the speaker.
 */
'local' | /**
 * The sound can be heard anywhere on the speaker's surface.
 */
'surface' | /**
 * The sound can be heard everywhere.
 */
'global';
/**
 * All other MapGenSettings feed into named noise expressions, and therefore placement can be overridden by including the name of a property in this dictionary. The probability and richness functions for placing specific tiles, entities, and decoratives can be overridden by including an entry named `{tile|entity|decorative}:(prototype name):{probability|richness}`.
 * Values either name a NamedNoiseExpression or can be literal numbers, stored as strings (e.g. `5`). All other controls can be overridden by a property expression names. Notable properties:
 *
 * - `moisture` - a value between 0 and 1 that determines whether a tile becomes sandy (low moisture) or grassy (high moisture).
 * - `aux` - a value between 0 and 1 that determines whether low-moisture tiles become sand or red desert.
 * - `temperature` - provides a value (vaguely representing degrees Celsius, varying between -20 and 50) that is used (together with moisture and aux) as part of tree and decorative placement.
 * - `elevation` - tiles values less than zero become water. Cliffs are placed along certain contours according to {@link CliffPlacementSettings | runtime:CliffPlacementSettings}.
 * - `cliffiness` - determines whether (when >0.5) or not (when <0.5) a cliff will be placed at an otherwise suitable (according to {@link CliffPlacementSettings | runtime:CliffPlacementSettings}) location.
 * - `enemy-base-intensity` - a number that is referenced by both `enemy-base-frequency` and `enemy-base-radius`. i.e. if this is overridden, enemy base frequency and size will both be affected and do something reasonable. By default, this expression returns a value proportional to distance from any starting point, clamped at about 7.
 * - `enemy-base-frequency` - a number representing average number of enemy bases per tile for a region, by default in terms of `enemy-base-intensity`.
 * - `enemy-base-radius` - a number representing the radius of an enemy base, if one were to be placed on the given tile, by default proportional to a constant plus `enemy-base-intensity`.
 * Climate controls ('Moisture' and 'Terrain type' at the bottom of the Terrain tab in the map generator GUI) don't have their own dedicated structures in MapGenSettings. Instead, their values are stored as property expression overrides with long names:
 *
 * - `control:moisture:frequency` - frequency (inverse of scale) multiplier for moisture noise.  Default is 1.
 * - `control:moisture:bias` - global bias for moisture (which normally varies between 0 and 1). Default is 0.
 * - `control:aux:frequency` - frequency (inverse of scale) multiplier for aux (called 'terrain type' in the GUI) noise.  Default is 1.
 * - `control:aux:bias` - global bias for aux/terrain type (which normally varies between 0 and 1). Default is 0.
 */
type PropertyExpressionNames = Record<string, string>;
/**
 * Types `"signal"` and `"item-group"` do not support filters.
 *
 * Filters are always used as an array of filters of a specific type. Every filter can only be used with its corresponding prototype type, and different types of prototype filters can not be mixed.
 */
type PrototypeFilter = (ModSettingPrototypeFilter | SpaceLocationPrototypeFilter | DecorativePrototypeFilter | TilePrototypeFilter | AsteroidChunkPrototypeFilter | ItemPrototypeFilter | TechnologyPrototypeFilter | RecipePrototypeFilter | AchievementPrototypeFilter | VirtualSignalPrototypeFilter | EquipmentPrototypeFilter | FluidPrototypeFilter | EntityPrototypeFilter)[];
type PrototypeFilterMode = 'none' | 'whitelist' | 'blacklist';
interface PrototypeHistory {
    /**
     * The mod that created this prototype.
     */
    created: string;
    /**
     * The mods that changed this prototype in the order they changed it.
     */
    changed: string[];
}
interface PrototypeStrafeSettings {
    max_distance: double;
    ideal_distance: double;
    ideal_distance_tolerance: double;
    ideal_distance_variance: double;
    ideal_distance_importance: float;
    ideal_distance_importance_variance: float;
    clockwise_chance: float;
    face_target: boolean;
}
interface PrototypeWithQuality {
    /**
     * Name of a prototype.
     */
    name: string;
    /**
     * Name of a quality prototype. Always defined when reading, defaults to "normal" when writing.
     */
    quality?: string;
}
interface ProxyContainerBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    read_empty_slots?: boolean;
    empty_slots_signal?: SignalID;
}
interface PumpBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    set_filter?: boolean;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
/**
 * An item filter may be specified in two ways, either as a string which is a quality prototype name or as a table.
 */
type QualityCondition = {
    /**
     * The prototype name of the quality.
     */
    quality?: string;
    /**
     * The comparator for quality.
     */
    comparator?: ComparatorString;
} | string;
/**
 * A quality prototype may be specified in one of two ways.
 */
type QualityID = /**
 * The quality prototype.
 */
LuaQualityPrototype | /**
 * The prototype name.
 */
string;
interface QuickBarSlot {
    /**
     * Type of slot content
     */
    type: 'record' | 'remote' | 'filter' | 'item';
    /**
     * Only present and mandatory when `type` is `record`.
     */
    record?: LuaRecord;
    /**
     * Only present and mandatory when `type` is `remote` or `filter`. Name must be present (cannot be a quality only item filter).
     */
    filter?: ItemFilter;
    /**
     * Only present and mandatory  when `type` is `remote`. Entities must be spider-vehicles.
     */
    selection?: LuaEntity[];
    /**
     * Only present and mandatory when `type` is `item`.
     */
    item?: LuaItem;
}
interface RadarBlueprintControlBehavior {
    /**
     * Defaults to `defines.control_behavior.radar.mode.surface`.
     */
    mode?: defines.control_behavior.radar.mode;
    universe_channel?: SignalID;
}
interface RadiusVisualisationSpecification {
    distance: double;
    offset: Vector;
    draw_in_cursor: boolean;
    draw_on_selection: boolean;
    distance_quality_multiplier?: Record<string, double>;
}
interface RailEndGoal {
    /**
     * Rail target.
     */
    rail: LuaEntity;
    direction: defines.rail_direction;
    /**
     * Goal priority. If not provided, defaults to 50.
     */
    priority?: uint8;
}
interface RailEndStart {
    rail: LuaEntity;
    direction: defines.rail_direction;
    /**
     * Defaults to `true`. Providing false will cause the pathfinder to reject a path that starts here and ends in the same segment as the path would be too short to provide correct alignment with a goal.
     */
    allow_path_within_segment?: boolean;
    /**
     * Defaults to `false`.
     */
    is_front?: boolean;
    /**
     * Start priority. Defaults to `50`.
     */
    priority?: uint8;
}
interface RailExtensionData {
    /**
     * Name of the entity prototype to be built
     */
    name: string;
    /**
     * Position of the entity to be built
     */
    position: MapPosition;
    /**
     * Direction of the entity to be built
     */
    direction: defines.direction;
    /**
     * Goal where this rail extension will go to
     */
    goal: RailLocation;
}
interface RailLocation {
    position: MapPosition;
    direction: defines.direction;
    rail_layer: defines.rail_layer;
}
interface RailSignalBaseBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    circuit_close_signal: boolean;
    circuit_read_signal: boolean;
    red_output_signal?: SignalID;
    orange_output_signal?: SignalID;
    green_output_signal?: SignalID;
    blue_output_signal?: SignalID;
    circuit_condition: CircuitCondition;
}
type RangeMode = 'center-to-center' | 'bounding-box-to-bounding-box' | 'center-to-bounding-box';
interface ReactorBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    read_fuel?: boolean;
    /**
     * Defaults to `false`.
     */
    read_temperature?: boolean;
    temperature_signal?: SignalID;
}
/**
 * The smooth orientation. It is a `float` in the range `[0, 1)` that covers a full circle, starting at the top and going clockwise.
 *
 * This means a value of `0` indicates "north", a value of `0.5` indicates "south". For example then, a value of `0.625` would indicate "south-west", and a value of `0.875` would indicate "north-west".
 */
type RealOrientation = float;
/**
 * A recipe category may be specified in one of two ways.
 */
type RecipeCategoryID = /**
 * By recipe category prototype.
 */
LuaRecipeCategoryPrototype | /**
 * By name of the recipe category prototype.
 */
string;
/**
 * A recipe may be specified in one of three ways.
 */
type RecipeID = /**
 * By recipe prototype.
 */
LuaRecipePrototype | /**
 * By instance of recipe.
 */
LuaRecipe | /**
 * By name of the recipe prototype.
 */
string;
/**
 * A recipe prototype with optional quality specification.
 */
interface RecipeIDAndQualityIDPair {
    /**
     * Recipe prototype.
     */
    name: RecipeID;
    /**
     * Quality prototype.
     */
    quality: QualityID;
}
interface BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'enabled' | 'hidden' | 'hidden-from-flow-stats' | 'hidden-from-player-crafting' | 'hidden-in-factoriopedia' | 'is-parameter' | 'allow-as-intermediate' | 'allow-intermediates' | 'allow-decomposition' | 'always-show-made-in' | 'has-ingredients' | 'has-products' | 'has-ingredient-item' | 'has-ingredient-fluid' | 'has-product-item' | 'has-product-fluid' | 'subgroup' | 'category' | 'energy' | 'emissions-multiplier' | 'request-paste-multiplier' | 'overload-multiplier';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type RecipePrototypeFilter = BaseRecipePrototypeFilter | RecipePrototypeFilterCategory | RecipePrototypeFilterEmissionsMultiplier | RecipePrototypeFilterEnergy | RecipePrototypeFilterHasIngredientFluid | RecipePrototypeFilterHasIngredientItem | RecipePrototypeFilterHasProductFluid | RecipePrototypeFilterHasProductItem | RecipePrototypeFilterOverloadMultiplier | RecipePrototypeFilterRequestPasteMultiplier | RecipePrototypeFilterSubgroup;
/**
 *
 * Applies to variant case `category`
 */
interface RecipePrototypeFilterCategory extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'category';
    /**
     * A {@link LuaRecipeCategoryPrototype | runtime:LuaRecipeCategoryPrototype} name
     */
    'category': string;
}
/**
 *
 * Applies to variant case `emissions-multiplier`
 */
interface RecipePrototypeFilterEmissionsMultiplier extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'emissions-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `energy`
 */
interface RecipePrototypeFilterEnergy extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'energy';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 * ```
 * -- selects recipes that consume sulfuric acid
 * {{filter = "has-ingredient-fluid", elem_filters = {{filter = "name", name = "sulfuric-acid"}}}}
 * ```
 * Applies to variant case `has-ingredient-fluid`
 */
interface RecipePrototypeFilterHasIngredientFluid extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'has-ingredient-fluid';
    /**
     * Matches if at least 1 ingredient is a fluid that matches these filters.
     */
    'elem_filters'?: FluidPrototypeFilter[];
}
/**
 *
 * Applies to variant case `has-ingredient-item`
 */
interface RecipePrototypeFilterHasIngredientItem extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'has-ingredient-item';
    /**
     * Matches if at least 1 ingredient is an item that matches these filters.
     */
    'elem_filters'?: ItemPrototypeFilter[];
}
/**
 *
 * Applies to variant case `has-product-fluid`
 */
interface RecipePrototypeFilterHasProductFluid extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'has-product-fluid';
    /**
     * Matches if at least 1 product is a fluid that matches
     */
    'elem_filters'?: FluidPrototypeFilter[];
}
/**
 * Usage example:
 * ```
 * -- selects recipes that produce an item
 * {{filter = "has-product-item"}}
 * -- selects recipes that produce iron plates
 * {{filter = "has-product-item", elem_filters = {{filter = "name", name = "iron-plate"}}}}
 * -- selects recipes that produce items that place furnaces
 * {{filter = "has-product-item", elem_filters = {{filter = "place-result", elem_filters = {{filter = "type", type = "furnace"}}}}}}
 * ```
 * Applies to variant case `has-product-item`
 */
interface RecipePrototypeFilterHasProductItem extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'has-product-item';
    /**
     * Matches if at least 1 product is an item that matches these filters.
     */
    'elem_filters'?: ItemPrototypeFilter[];
}
/**
 *
 * Applies to variant case `overload-multiplier`
 */
interface RecipePrototypeFilterOverloadMultiplier extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'overload-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `request-paste-multiplier`
 */
interface RecipePrototypeFilterRequestPasteMultiplier extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'request-paste-multiplier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `subgroup`
 */
interface RecipePrototypeFilterSubgroup extends BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'subgroup';
    /**
     * A {@link LuaItemSubGroup | runtime:LuaItemSubGroup} name
     */
    'subgroup': string;
}
/**
 * Represents an object that can be {@link registered | runtime:LuaBootstrap::register_on_object_destroyed} for the {@link on_object_destroyed | runtime:on_object_destroyed} event. Each target has an associated {@link defines.target_type | runtime:defines.target_type} and some have a unique identifier.
 */
type RegistrationTarget = /**
 * Target type {@link entity | runtime:defines.target_type.entity}; `useful_id` {@link LuaEntity::unit_number | runtime:LuaEntity::unit_number}
 */
LuaEntity | /**
 * Target type {@link equipment | runtime:defines.target_type.equipment}
 */
LuaEquipment | /**
 * Target type {@link equipment_grid | runtime:defines.target_type.equipment_grid}; `useful_id` {@link LuaEquipmentGrid::unique_id | runtime:LuaEquipmentGrid::unique_id}
 */
LuaEquipmentGrid | /**
 * Target type {@link item | runtime:defines.target_type.item}; `useful_id` {@link LuaItemCommon::item_number | runtime:LuaItemCommon::item_number}
 */
LuaItem | /**
 * Target type {@link logistic_cell | runtime:defines.target_type.logistic_cell}
 */
LuaLogisticCell | /**
 * Target type {@link logistic_network | runtime:defines.target_type.logistic_network}; `useful_id` {@link LuaLogisticNetwork::network_id | runtime:LuaLogisticNetwork::network_id}
 */
LuaLogisticNetwork | /**
 * Target type {@link logistic_section | runtime:defines.target_type.logistic_section}
 */
LuaLogisticSection | /**
 * Target type {@link permission_group | runtime:defines.target_type.permission_group}; `useful_id` {@link LuaPermissionGroup::group_id | runtime:LuaPermissionGroup::group_id}
 */
LuaPermissionGroup | /**
 * Target type {@link planet | runtime:defines.target_type.planet}
 */
LuaPlanet | /**
 * Target type {@link player | runtime:defines.target_type.player}; `useful_id` {@link LuaPlayer::index | runtime:LuaPlayer::index}
 */
LuaPlayer | /**
 * Target type {@link rail_path | runtime:defines.target_type.rail_path}
 */
LuaRailPath | /**
 * Target type {@link render_object | runtime:defines.target_type.render_object}; `useful_id` {@link LuaRenderObject::id | runtime:LuaRenderObject::id}
 */
LuaRenderObject | /**
 * Target type {@link space_platform | runtime:defines.target_type.space_platform}; `useful_id` {@link LuaSpacePlatform::index | runtime:LuaSpacePlatform::index}
 */
LuaSpacePlatform | /**
 * Target type {@link surface | runtime:defines.target_type.surface}; `useful_id` {@link LuaSurface::index | runtime:LuaSurface::index}
 */
LuaSurface | /**
 * Target type {@link train | runtime:defines.target_type.train}; `useful_id` {@link LuaTrain::id | runtime:LuaTrain::id}
 */
LuaTrain | /**
 * Target type {@link commandable | runtime:defines.target_type.commandable}; `useful_id` {@link LuaCommandable::unique_id | runtime:LuaCommandable::unique_id}
 */
LuaCommandable | /**
 * Target type {@link custom_chart_tag | runtime:defines.target_type.custom_chart_tag}; `useful_id` {@link LuaCustomChartTag::tag_number | runtime:LuaCustomChartTag::tag_number}
 */
LuaCustomChartTag | /**
 * Target type {@link gui_element | runtime:defines.target_type.gui_element}; `useful_id` {@link LuaGuiElement::index | runtime:LuaGuiElement::index}
 */
LuaGuiElement | /**
 * Target type {@link cargo_hatch | runtime:defines.target_type.cargo_hatch}
 */
LuaCargoHatch | /**
 * Target type {@link schedule | runtime:defines.target_type.schedule}
 */
LuaSchedule | /**
 * Target type {@link territory | runtime:defines.target_type.territory}
 */
LuaTerritory | /**
 * Target type {@link segmented_unit | runtime:defines.target_type.segmented_unit}; `useful_id` {@link LuaSegmentedUnit::unit_number | runtime:LuaSegmentedUnit::unit_number}
 */
LuaSegmentedUnit | /**
 * Target type {@link electric_network | runtime:defines.target_type.electric_network}
 */
LuaElectricNetwork | /**
 * Target type {@link electric_sub_network | runtime:defines.target_type.electric_sub_network}; `useful_id` {@link LuaElectricSubNetwork::id | runtime:LuaElectricSubNetwork::id}
 */
LuaElectricSubNetwork | /**
 * Target type {@link force | runtime:defines.target_type.force}; `useful_id` {@link LuaForce::index | runtime:LuaForce::index}
 */
LuaForce;
/**
 * A number between 0 and 255 inclusive, represented by one of the following named strings or the string version of the number. For example `"10"` and `"decals"` are both valid. Higher values are rendered above lower values.
 */
type RenderLayer = /**
 * A string of a number
 */
string | /**
 * 0
 */
'zero' | /**
 * 1
 */
'background-transitions' | /**
 * 2
 */
'under-tiles' | /**
 * 10
 */
'decals' | /**
 * 11
 */
'above-tiles' | /**
 * 12
 */
'ground-layer-1' | /**
 * 13
 */
'ground-layer-2' | /**
 * 14
 */
'ground-layer-3' | /**
 * 15
 */
'ground-layer-4' | /**
 * 16
 */
'ground-layer-5' | /**
 * 29
 */
'lower-radius-visualization' | /**
 * 30
 */
'radius-visualization' | /**
 * 65
 */
'transport-belt-integration' | /**
 * 66
 */
'resource' | /**
 * 67
 */
'building-smoke' | /**
 * 68
 */
'rail-stone-path-lower' | /**
 * 76
 */
'rail-stone-path' | /**
 * 84
 */
'rail-tie' | /**
 * 92
 */
'decorative' | /**
 * 93
 */
'ground-patch' | /**
 * 94
 */
'ground-patch-higher' | /**
 * 95
 */
'ground-patch-higher2' | /**
 * 96
 */
'rail-chain-signal-metal' | /**
 * 97
 */
'rail-screw' | /**
 * 100
 */
'rail-metal' | /**
 * 102
 */
'remnants' | /**
 * 103
 */
'floor' | /**
 * 104
 */
'transport-belt' | /**
 * 105
 */
'transport-belt-endings' | /**
 * 106
 */
'floor-mechanics-under-corpse' | /**
 * 107
 */
'corpse' | /**
 * 108
 */
'floor-mechanics' | /**
 * 109
 */
'item' | /**
 * 117
 */
'transport-belt-reader' | /**
 * 118
 */
'lower-object' | /**
 * 120
 */
'transport-belt-circuit-connector' | /**
 * 121
 */
'lower-object-above-shadow' | /**
 * 122
 */
'lower-object-overlay' | /**
 * 123
 */
'object-under' | /**
 * 124
 */
'object' | /**
 * 125
 */
'cargo-hatch' | /**
 * 126
 */
'higher-object-under' | /**
 * 127
 */
'higher-object-above' | /**
 * 128
 */
'train-stop-top' | /**
 * 129
 */
'item-in-inserter-hand' | /**
 * 130
 */
'above-inserters' | /**
 * 131
 */
'wires' | /**
 * 132
 */
'under-elevated' | /**
 * 133
 */
'elevated-rail-stone-path-lower' | /**
 * 134
 */
'elevated-rail-stone-path' | /**
 * 135
 */
'elevated-rail-tie' | /**
 * 136
 */
'elevated-rail-screw' | /**
 * 137
 */
'elevated-rail-metal' | /**
 * 138
 */
'elevated-rail-above-metal' | /**
 * 141
 */
'elevated-lower-object' | /**
 * 142
 */
'elevated-object' | /**
 * 143
 */
'elevated-higher-object' | /**
 * 149
 */
'fluid-visualization' | /**
 * 150
 */
'wires-above' | /**
 * 153
 */
'entity-info-icon' | /**
 * 154
 */
'entity-info-icon-above' | /**
 * 157
 */
'explosion' | /**
 * 158
 */
'projectile' | /**
 * 159
 */
'smoke' | /**
 * 160
 */
'air-object' | /**
 * 161
 */
'air-entity-info-icon' | /**
 * 162
 */
'light-effect' | /**
 * 187
 */
'selection-box' | /**
 * 188
 */
'higher-selection-box' | /**
 * 189
 */
'collision-selection-box' | /**
 * 190
 */
'arrow' | /**
 * 226
 */
'cursor';
type RequestFromLocation = 'planet' | 'platforms' | 'all';
interface ResearchCondition {
    condition?: CircuitCondition;
    /**
     * The technology to research when the condition passes.
     */
    name?: string;
    /**
     * The technology level to research (only applicable for infinite technologies) defaults to 0.
     */
    count?: uint32;
}
interface ResearchIngredient {
    /**
     * Prototype name of the required item.
     */
    name: string;
    /**
     * Amount of items required to research one unit of technology.
     */
    amount: uint16;
}
interface BaseResearchTrigger {
    type: 'craft-item' | 'mine-entity' | 'craft-fluid' | 'send-item-to-orbit' | 'capture-spawner' | 'build-entity' | 'create-space-platform' | 'scripted';
}
type ResearchTrigger = BaseResearchTrigger | ResearchTriggerBuildEntity | ResearchTriggerCaptureSpawner | ResearchTriggerCraftFluid | ResearchTriggerCraftItem | ResearchTriggerMineEntity | ResearchTriggerScripted | ResearchTriggerSendItemToOrbit;
/**
 *
 * Applies to variant case `build-entity`
 */
interface ResearchTriggerBuildEntity extends BaseResearchTrigger {
    'type': 'build-entity';
    'entity': EntityIDFilter;
}
/**
 *
 * Applies to variant case `capture-spawner`
 */
interface ResearchTriggerCaptureSpawner extends BaseResearchTrigger {
    'type': 'capture-spawner';
    'entity'?: string;
}
/**
 *
 * Applies to variant case `craft-fluid`
 */
interface ResearchTriggerCraftFluid extends BaseResearchTrigger {
    'type': 'craft-fluid';
    'amount': double;
    'fluid': string;
}
/**
 *
 * Applies to variant case `craft-item`
 */
interface ResearchTriggerCraftItem extends BaseResearchTrigger {
    'type': 'craft-item';
    'count': ItemCountType;
    'item': ItemIDFilter;
}
/**
 *
 * Applies to variant case `mine-entity`
 */
interface ResearchTriggerMineEntity extends BaseResearchTrigger {
    'type': 'mine-entity';
    /**
     * The trigger is considered fulfilled if at least one of these entities is mined.
     */
    'entities': string[];
}
/**
 *
 * Applies to variant case `scripted`
 */
interface ResearchTriggerScripted extends BaseResearchTrigger {
    'type': 'scripted';
    'trigger_description': LocalisedString;
}
/**
 *
 * Applies to variant case `send-item-to-orbit`
 */
interface ResearchTriggerSendItemToOrbit extends BaseResearchTrigger {
    'type': 'send-item-to-orbit';
    'item': ItemIDFilter;
}
interface Resistance {
    /**
     * Absolute damage decrease.
     */
    decrease: float;
    /**
     * Percentual damage decrease. Expected range is from 0 to 1, e.g. 0.5 is 50%.
     */
    percent: float;
}
interface RidingState {
    acceleration: defines.riding.acceleration;
    direction: defines.riding.direction;
}
interface RoboportBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    read_items_mode?: boolean;
    read_robot_stats?: boolean;
    available_logistic_output_signal?: SignalID;
    total_logistic_output_signal?: SignalID;
    available_construction_output_signal?: SignalID;
    total_construction_output_signal?: SignalID;
    roboport_count_output_signal?: SignalID;
}
interface RocketSiloBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `logistic_inventory`.
     */
    read_items_mode?: defines.control_behavior.rocket_silo.read_mode;
    /**
     * Defaults to `false`.
     */
    read_launched?: boolean;
    launched_signal?: SignalID;
}
interface RollingStockDrawData {
    position: MapPosition;
    orientation: RealOrientation;
    slope: float;
    height: float;
}
interface RuntimeTooltipField {
    id?: uint32;
    name: LocalisedString;
    value: LocalisedString;
    order?: uint8;
}
interface SavedLogisticFilters {
    trash_not_requested: boolean;
    sections: SavedLogisticSection[];
}
interface SavedLogisticSection {
    group?: string;
    filters?: LogisticFilter[];
    multiplier?: float;
    active?: boolean;
}
interface ScheduleInterrupt {
    /**
     * Defaults to an empty string.
     */
    name?: string;
    conditions?: WaitCondition[];
    targets?: ScheduleRecord[];
    /**
     * Defaults to `false`.
     */
    inside_interrupt?: boolean;
}
interface ScheduleRecord {
    /**
     * Name of the station.
     */
    station?: string;
    rail?: LuaEntity;
    /**
     * When a train is allowed to reach rail target from any direction it will be `nil`. If rail has to be reached from specific direction, this value allows to choose the direction. This value corresponds to {@link LuaEntity::connected_rail_direction | runtime:LuaEntity::connected_rail_direction} of a TrainStop.
     */
    rail_direction?: defines.rail_direction;
    /**
     * When reading this will always be present but may be an empty array.
     */
    wait_conditions?: WaitCondition[];
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    temporary?: boolean;
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    created_by_interrupt?: boolean;
    /**
     * When reading this will always be present. Defaults to `true` when writing.
     */
    allows_unloading?: boolean;
}
interface ScheduleRecordPosition {
    /**
     * The schedule index
     */
    schedule_index?: uint32;
    /**
     * The interrupt index
     */
    interrupt_index?: uint32;
}
/**
 * An area defined using the map editor.
 */
interface ScriptArea {
    area: BoundingBox;
    name: string;
    color: Color;
    id: uint32;
}
/**
 * Assumes premultiplied alpha where applicable.
 */
type ScriptBitmapFormat = /**
 * 4 bytes per pixel.
 */
'rgba8888' | /**
 * 2 bytes per pixel, same as {@link LuaForce::get_chunk_chart | runtime:LuaForce::get_chunk_chart}.
 */
'bgr565';
/**
 * A position defined using the map editor.
 */
interface ScriptPosition {
    position: MapPosition;
    name: string;
    color: Color;
    id: uint32;
}
type ScriptRenderMode = /**
 * Draw the object in the game world.
 */
'game' | /**
 * Draw the object on the map.
 */
'chart' | /**
 * Draw the object only when the player holds a buildable item trying to build an entity.
 */
'build-cursor';
/**
 * When writing it is possible to give LuaEntity or MapPosition directly. However, reading always returns the full ScriptRenderTargetTable.
 *
 * The full ScriptRenderTargetTable allows specifying cursor targets and an offset for entity targets.
 *
 * If an entity target of an object (except its `orientation_target`) is destroyed or changes surface, then the object is also destroyed.
 * @example ```
target = some_lua_entity
```
 * @example ```
target = {1, 4}
```
 * @example ```
target = {type = "entity", entity = another_lua_entity, offset = {-0.5, 1}}
```
 * @example ```
target = {type = "position", position = {2.5, 3}}
```
 * @example ```
target = {type = "cursor", offset = {6, 7}}
```
 * @example ```
target = {type = "build-cursor", offset = {3.2, -4.5}}
```
 */
type ScriptRenderTarget = LuaEntity | MapPosition | ScriptRenderTargetTable;
/**
 * If an entity target of an object (except its `orientation_target`) is destroyed or changes surface, then the object is also destroyed.
 *
 * Targets of type `"cursor"` draw at the position of the player's cursor.
 *
 * Targets of type `"build-cursor"` draw at the position of the player's build cursor, including snapping to the build position. The offset is rotated by the entity's direction and mirrored if the entity to be built is mirrored. Recommended to be combined with {@link ScriptRenderMode::build-cursor | runtime:ScriptRenderMode::build-cursor}.
 * @example ```
{type = "entity", entity = some_lua_entity, offset = {-0.5, 1}}
```
 * @example ```
{entity = some_lua_entity, offset = {-0.5, 1}} -- same target as previous example
```
 * @example ```
{type = "position", position = {2.5, 3}}
```
 * @example ```
{position = {2.5, 3}} -- same target as previous example
```
 * @example ```
{type = "cursor", offset = {6, 7}}
```
 * @example ```
{type = "build-cursor", offset = {3.2, -4.5}}
```
 */
interface ScriptRenderTargetTable {
    /**
     * Defaults to `"entity"` if `entity` is given. Defaults to `"position"` if `position` is given.
     */
    type?: 'entity' | 'position' | 'cursor' | 'build-cursor';
    /**
     * Only used, and mandatory if `type` is `entity`.
     */
    entity?: LuaEntity;
    /**
     * Only used if `type` is `entity`, `cursor` or `build-cursor`. Defaults to `{0, 0}`.
     */
    offset?: Vector;
    /**
     * Only used, and mandatory if `type` is `position`.
     */
    position?: MapPosition;
}
type ScriptSpriteLightMode = /**
 * Draw as a regular sprite which occludes light under it if this option is enabled in graphics settings.
 */
'occluder' | /**
 * Draw as light.
 */
'light' | /**
 * Draw as both occluder and light at once to make the sprite visible during the day and glow at night.
 */
'glow';
/**
 * Scroll policy of a {@link scroll pane | runtime:LuaGuiElement}.
 */
type ScrollPolicy = 'never' | 'dont-show-but-allow-scrolling' | 'always' | 'auto' | 'auto-and-reserve-space';
/**
 * A runtime representation of {@link SegmentEngineSpecification | prototype:SegmentEngineSpecification}.
 */
interface SegmentEngineSpecification {
    /**
     * All segments (except for the head segment) that compose the body of the segmented unit.
     */
    segments: SegmentSpecification[];
    /**
     * The maximum number of body nodes that a segmented unit instance can have.
     */
    max_body_nodes: uint32;
}
/**
 * A runtime representation of {@link SegmentSpecification | prototype:SegmentSpecification}.
 */
interface SegmentSpecification {
    /**
     * The {@link SegmentPrototype | prototype:SegmentPrototype} at this position in the unit.
     */
    segment: LuaEntityPrototype;
    /**
     * The distance (in tiles) along the unit's body between this segment's center and the head {@link SegmentedUnitPrototype | prototype:SegmentedUnitPrototype}'s center. This value is automatically pre-calculated after the prototype phase.
     */
    distance_from_head: double;
}
/**
 * A structure describing the state of a {@link LuaSegmentedUnit | runtime:LuaSegmentedUnit}'s AI.
 */
interface BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    type: defines.segmented_unit_ai_state;
}
/**
 * A structure describing the state of a {@link LuaSegmentedUnit | runtime:LuaSegmentedUnit}'s AI.
 */
type SegmentedUnitAIState = BaseSegmentedUnitAIState | SegmentedUnitAIStateAttacking | SegmentedUnitAIStateEnragedAtNothing | SegmentedUnitAIStateEnragedAtTarget | SegmentedUnitAIStateInvestigating | SegmentedUnitAIStatePatrolling;
/**
 *
 * Applies to variant case `defines.segmented_unit_ai_state.attacking`
 */
interface SegmentedUnitAIStateAttacking extends BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    'type': defines.segmented_unit_ai_state.attacking;
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    'destination'?: MapPosition;
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    'target'?: LuaEntity;
}
/**
 *
 * Applies to variant case `defines.segmented_unit_ai_state.enraged_at_nothing`
 */
interface SegmentedUnitAIStateEnragedAtNothing extends BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    'type': defines.segmented_unit_ai_state.enraged_at_nothing;
    /**
     * The arbitrary position the segmented unit is navigating to while searching for a nearby attack target.
     */
    'destination': MapPosition;
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the non-enraged states. See {@link SegmentedUnitPrototype::enraged_duration | prototype:SegmentedUnitPrototype::enraged_duration}.
     */
    'last_damage_time': MapTick;
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    'remaining_time': MapTick;
}
/**
 *
 * Applies to variant case `defines.segmented_unit_ai_state.enraged_at_target`
 */
interface SegmentedUnitAIStateEnragedAtTarget extends BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    'type': defines.segmented_unit_ai_state.enraged_at_target;
    /**
     * True if the `target` entity attacked this segmented unit. Entities that have attacked this segmented unit will have attack priority over those that have not.
     */
    'attacked_me': boolean;
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    'destination'?: MapPosition;
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the other states. See {@link SegmentedUnitPrototype::enraged_duration | prototype:SegmentedUnitPrototype::enraged_duration}.
     */
    'last_damage_time': MapTick;
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    'remaining_time': MapTick;
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    'target'?: LuaEntity;
}
/**
 *
 * Applies to variant case `defines.segmented_unit_ai_state.investigating`
 */
interface SegmentedUnitAIStateInvestigating extends BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    'type': defines.segmented_unit_ai_state.investigating;
    /**
     * The position where the unit detected a disturbance in its territory and is presently navigating towards.
     */
    'destination': MapPosition;
}
/**
 *
 * Applies to variant case `defines.segmented_unit_ai_state.patrolling`
 */
interface SegmentedUnitAIStatePatrolling extends BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    'type': defines.segmented_unit_ai_state.patrolling;
    /**
     * Read-only. The position of the `waypoint` the unit is navigating to. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    'destination': MapPosition;
    /**
     * Index into the unit's territory's {@link LuaTerritory::get_patrol_path | runtime:LuaTerritory::get_patrol_path} array. If the unit is not assigned to a territory, then this value is an index into a patrol path that the engine internally uses to guide the segmented unit and cannot be directly accessed. See {@link SegmentedUnitPrototype::territory_radius | prototype:SegmentedUnitPrototype::territory_radius}.
     */
    'waypoint': uint32;
}
interface SelectedPrototypeData {
    /**
     * The base type of the prototype. E.g. `"entity"`.
     */
    base_type: IDType;
    /**
     * The `type` of the prototype. E.g. `"tree"`.
     */
    derived_type: string;
    /**
     * The `name` of the prototype. E.g. `"tree-05"`.
     */
    name: string;
    /**
     * The `name` of the quality prototype if any. E.g. `"normal"`.
     */
    quality?: string;
}
/**
 * A set of flags on a selection tool that define how entities and tiles are selected. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
 */
type SelectionModeFlags = Record</**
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
 * Selects entities which are considered a {@link building | runtime:LuaEntityPrototype::is_building}, plus landmines.
 */
'buildable-type' | /**
 * Selects no entities or tiles, but is useful to select an area.
 */
'nothing' | /**
 * Selects entities and tiles that can be {@link built by an item | runtime:LuaItemPrototype::place_result}.
 */
'items-to-place' | /**
 * Selects all entities.
 */
'any-entity' | /**
 * Selects all tiles.
 */
'any-tile' | /**
 * Selects entities with the same force as the selecting player.
 */
'same-force' | /**
 * Selects entities with a different force as the selecting player.
 */
'not-same-force' | /**
 * Selects entities from a {@link friendly | runtime:LuaForce::is_friend} force.
 */
'friend' | /**
 * Selects entities from an {@link enemy | runtime:LuaForce::is_enemy} force.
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
 * Selects entities that are {@link entities with health | runtime:LuaEntity::is_entity_with_health}.
 */
'entity-with-health' | /**
 * Selects entities that are {@link military targets | runtime:LuaEntity::is_military_target}.
 */
'is-military-target' | /**
 * Selects entities that are {@link entities with owner | runtime:LuaEntity::is_entity_with_owner}.
 */
'entity-with-owner' | /**
 * Selects entities that are not `rolling-stock`s.
 */
'avoid-rolling-stock' | 'avoid-vehicle' | 'controllable' | 'controllable-add' | 'controllable-remove' | /**
 * Selects entities that are `entity-ghost`s.
 */
'entity-ghost' | /**
 * Selects entities that are `tile-ghost`s.
 */
'tile-ghost', true>;
type SelectorCombinatorParameterOperation = 'select' | 'count' | 'random' | 'quality-transfer' | 'rocket-capacity' | 'stack-size' | 'quality-filter' | 'time' | 'quality-select';
interface BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    operation?: SelectorCombinatorParameterOperation;
}
type SelectorCombinatorParameters = BaseSelectorCombinatorParameters | SelectorCombinatorParametersCount | SelectorCombinatorParametersQualityFilter | SelectorCombinatorParametersQualitySelect | SelectorCombinatorParametersQualityTransfer | SelectorCombinatorParametersRandom | SelectorCombinatorParametersSelect | SelectorCombinatorParametersTime;
/**
 *
 * Applies to variant case `count`
 */
interface SelectorCombinatorParametersCount extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'count';
    /**
     * The signal to emit.
     */
    'count_signal'?: SignalID;
}
/**
 *
 * Applies to variant case `quality-filter`
 */
interface SelectorCombinatorParametersQualityFilter extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'quality-filter';
    /**
     * The quality condition to use. Defaults to `null`.
     */
    'quality_filter'?: QualityCondition;
}
/**
 *
 * Applies to variant case `quality-select`
 */
interface SelectorCombinatorParametersQualitySelect extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'quality-select';
    /**
     * Defaults to `true`.
     */
    'select_highest_quality'?: boolean;
}
/**
 *
 * Applies to variant case `quality-transfer`
 */
interface SelectorCombinatorParametersQualityTransfer extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'quality-transfer';
    'quality_destination_signal': SignalID;
    'quality_source_signal'?: SignalIDBase;
    'quality_source_static'?: BlueprintQualityID;
    /**
     * Defaults to `false`.
     */
    'select_quality_from_signal'?: boolean;
}
/**
 *
 * Applies to variant case `random`
 */
interface SelectorCombinatorParametersRandom extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'random';
    /**
     * Defaults to `0`.
     */
    'random_update_interval'?: uint32;
}
/**
 *
 * Applies to variant case `select`
 */
interface SelectorCombinatorParametersSelect extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'select';
    /**
     * Defaults to `"="`.
     */
    'index_comparator'?: ComparatorString;
    /**
     * The signal index to use if not using a specific `index_signal`. Defaults to `0`.
     */
    'index_constant'?: int32;
    /**
     * The signal to use, if any.
     */
    'index_signal'?: SignalID;
    /**
     * Whether the maximum value is used. Defaults to `true`.
     */
    'select_max'?: boolean;
}
/**
 *
 * Applies to variant case `time`
 */
interface SelectorCombinatorParametersTime extends BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    'operation'?: 'time';
    /**
     * ;
     */
    'day_length_signal'?: SignalID;
    /**
     * ;
     */
    'day_tick_signal'?: SignalID;
    /**
     * ;
     */
    'game_tick_signal'?: SignalID;
}
interface SharedProbabilityDefinition {
    /**
     * Lower end of the range of shared roll values that will allow product to be given. Must be >= `0` and <= `max`.
     */
    min: double;
    /**
     * Upper end of the range of shared roll values that will allow product to be given. Must be >= `min` and <= `1`.
     */
    max: double;
}
/**
 * An actual signal transmitted by the network.
 */
interface Signal {
    /**
     * ID of the signal.
     */
    signal: SignalID;
    /**
     * Value of the signal.
     */
    count: int32;
}
/**
 * A signal filter may be specified in two ways, either as a string which is a virtual signal name or item prototype name or as a table.
 *
 * When the LogisticFilter that this is used in has a non-zero `min` value then `comparator` must be `"="` (the default when writing) and `quality` is mandatory.
 */
type SignalFilter = {
    /**
     * The type of the signal filter. If not provided, and `name` is the name of a {@link SignalIDType | runtime:SignalIDType}-type prototype, its type is used. Defaults to `"item"` otherwise.
     */
    type?: SignalIDType;
    /**
     * Name of the signal.
     */
    name: string;
    /**
     * The prototype name of the signal's quality. `nil` for any quality. Mandatory if the LogisticFilter that this SignalFilter is being used in has a non-zero `min` value.
     */
    quality?: QualityID;
    /**
     * The comparator for quality. When reading, this will be `nil` for any quality. When writing it defaults to `"="`.
     */
    comparator?: ComparatorString;
} | string;
interface SignalID {
    /**
     * The type of the signal. If the type is `"item"`, this will be `nil` when reading.
     */
    type?: SignalIDType;
    /**
     * Name of the prototype.
     */
    name?: string;
    /**
     * The prototype name of the signal's quality. Defaults to `normal`.
     */
    quality?: QualityID;
}
interface SignalIDBase {
    /**
     * The type of the signal. If the type is `"item"`, this will be `nil` when reading.
     */
    type?: SignalIDType;
    /**
     * Name of the prototype.
     */
    name?: string;
}
type SignalIDType = 'item' | 'fluid' | 'virtual' | 'entity' | 'recipe' | 'space-location' | 'asteroid-chunk' | 'quality';
interface SimpleBoundingBox {
    left_top: MapPosition;
    right_bottom: MapPosition;
}
interface SimulationDefinition {
    planet: SpaceLocationID;
    game_view_settings: GameViewSettings;
    save: string;
    init: string;
    update: string;
    mods: string[];
    init_update_count: uint32;
    length: uint32;
    generate_map: boolean;
    checkboard: boolean;
    hide_health_bars: boolean;
    mute_technology_finished_sound: boolean;
    mute_alert_sounds: boolean;
    volume_modifier?: float;
    override_volume?: boolean;
    mute_wind_sounds?: boolean;
    hide_factoriopedia_gradient?: boolean;
}
type SimulationWidgetType = 'signal-id' | 'signal-id-base' | 'signal-or-number' | 'simple-slot' | 'simple-item-slot' | 'simple-item-with-quality-slot' | 'recipe-slot' | 'quickbar-slot' | 'logistics-button' | 'logistics-button-space' | 'text-button-localised-substring' | 'text-button' | 'text-button-substring' | 'inventory-limit-slot-button' | 'train-schedule-action-button' | 'choose-button' | 'textfield' | 'item-group-tab' | 'drop-down' | 'check-box' | 'switch' | 'label';
interface SingleFluidBoxBlueprintControlBehavior {
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `send_contents`.
     */
    circuit_mode_of_operation?: defines.control_behavior.single_fluid_box.exclusive_mode;
    /**
     * Defaults to `false`.
     */
    read_temperature?: boolean;
    temperature_signal: SignalID;
}
interface SlotFilter {
    /**
     * Position of the corresponding filter slot.
     */
    index: uint32;
    /**
     * Name of the prototype to filter for.
     */
    name: string;
}
interface SmokeSource {
    name: string;
    frequency: float;
    offset: float;
    position?: Vector;
    north_position?: Vector;
    north_east_position?: Vector;
    east_position?: Vector;
    south_east_position?: Vector;
    south_position?: Vector;
    south_west_position?: Vector;
    west_position?: Vector;
    north_west_position?: Vector;
    deviation?: MapPosition;
    starting_frame: uint16;
    starting_frame_deviation: uint16;
    height: float;
    height_deviation: float;
    starting_vertical_speed: float;
    starting_vertical_speed_deviation: float;
    vertical_speed_slowdown: float;
}
/**
 * It can be either the name of a {@link SoundPrototype | prototype:SoundPrototype} defined in the data stage, or a path in the form `"type/name"`. The latter option can be sorted into four categories.
 *
 * The validity of a SoundPath can be verified at runtime using {@link LuaHelpers::is_valid_sound_path | runtime:LuaHelpers::is_valid_sound_path}.
 * The utility and ambient types each contain general use sound prototypes defined by the game itself.
 *
 * - `"utility"` - Uses {@link UtilitySounds | prototype:UtilitySounds}. Example: `"utility/wire_connect_pole"`
 * - `"ambient"` - Uses {@link AmbientSound::sound | prototype:AmbientSound::sound}. Variable sounds cannot be used. Example: `"ambient/resource-deficiency"`
 * The following types can be combined with any tile name as long as its prototype defines the corresponding sound.
 *
 * - `"tile-walking"` - Uses {@link TilePrototype::walking_sound | prototype:TilePrototype::walking_sound}. Example: `"tile-walking/concrete"`
 * - `"tile-mined"` - Uses {@link TilePrototype::mined_sound | prototype:TilePrototype::mined_sound}
 * - `"tile-build-small"` - Uses {@link TilePrototype::build_sound | prototype:TilePrototype::build_sound}. Example: `"tile-build-small/concrete"`
 * - `"tile-build-medium"` - Uses {@link TilePrototype::build_sound | prototype:TilePrototype::build_sound}
 * - `"tile-build-large"` - Uses {@link TilePrototype::build_sound | prototype:TilePrototype::build_sound}
 * The following types can be combined with any entity name as long as its prototype defines the corresponding sound.
 *
 * - `"entity-build"` - Uses {@link EntityPrototype::build_sound | prototype:EntityPrototype::build_sound}. Example: `"entity-build/wooden-chest"`
 * - `"entity-mined"` - Uses {@link EntityPrototype::mined_sound | prototype:EntityPrototype::mined_sound}
 * - `"entity-mining"` - Uses {@link EntityPrototype::mining_sound | prototype:EntityPrototype::mining_sound}
 * - `"entity-rotated"` - Uses {@link EntityPrototype::rotated_sound | prototype:EntityPrototype::rotated_sound}
 * - `"entity-open"` - Uses {@link EntityPrototype::open_sound | prototype:EntityPrototype::open_sound}
 * - `"entity-close"` - Uses {@link EntityPrototype::close_sound | prototype:EntityPrototype::close_sound}
 * The following types can be combined with any item name as long as its prototype defines the corresponding sound.
 *
 * - `"item-open"` - Uses {@link ItemPrototype::open_sound | prototype:ItemPrototype::open_sound}. Example: `"item-open/modular-armor"`
 * - `"item-close"` - Uses {@link ItemPrototype::close_sound | prototype:ItemPrototype::close_sound}
 * - `"item-pick"` - Uses {@link ItemPrototype::pick_sound | prototype:ItemPrototype::pick_sound}. Example: `"item-pick/transport-belt"`
 * - `"item-drop"` - Uses {@link ItemPrototype::drop_sound | prototype:ItemPrototype::drop_sound}
 * - `"item-move"` - Uses {@link ItemPrototype::inventory_move_sound | prototype:ItemPrototype::inventory_move_sound}
 */
type SoundPath = string;
/**
 * Defines which slider in the game's sound settings affects the volume of this sound. Furthermore, some sound types are mixed differently than others, e.g. zoom level effects are applied.
 */
type SoundType = 'game-effect' | 'gui-effect' | 'ambient' | 'environment' | 'walking' | 'alert' | 'wind' | 'world-ambient' | 'weapon' | 'explosion' | 'enemy';
interface SpaceConnectionAsteroidSpawnDefinition {
    /**
     * `asteroid-chunk` or `entity`
     */
    type: string;
    /**
     * The asteroid chunk or entity name.
     */
    asteroid: string;
    spawn_points: SpaceConnectionAsteroidSpawnPoint[];
}
interface SpaceConnectionAsteroidSpawnPoint {
    probability: double;
    speed: double;
    distance: double;
}
/**
 * A space connection prototype may be specified in one of two ways.
 */
type SpaceConnectionID = /**
 * The space connection prototype.
 */
LuaSpaceConnectionPrototype | /**
 * The prototype name.
 */
string;
interface SpaceDustEffectProperties {
    animation_speed: float;
}
interface SpaceLocationAsteroidSpawnDefinition {
    /**
     * `asteroid-chunk` or `entity`
     */
    type: string;
    /**
     * The asteroid chunk or entity name.
     */
    asteroid: string;
    probability: double;
    speed: double;
    angle_when_stopped: float;
}
/**
 * A space location prototype may be specified in one of two ways.
 */
type SpaceLocationID = /**
 * The space location prototype.
 */
LuaSpaceLocationPrototype | /**
 * The prototype name.
 */
string;
interface BaseSpaceLocationPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'fly-condition' | 'type' | 'solar-power-in-space';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type SpaceLocationPrototypeFilter = BaseSpaceLocationPrototypeFilter | SpaceLocationPrototypeFilterSolarPowerInSpace | SpaceLocationPrototypeFilterType;
/**
 *
 * Applies to variant case `solar-power-in-space`
 */
interface SpaceLocationPrototypeFilterSolarPowerInSpace extends BaseSpaceLocationPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'solar-power-in-space';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `type`
 */
interface SpaceLocationPrototypeFilterType extends BaseSpaceLocationPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'type';
    /**
     * The prototype type, or a list of acceptable types.
     */
    'type': string | string[];
}
interface SpacePlatformHubBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    read_contents?: boolean;
    /**
     * Defaults to `false`.
     */
    read_empty_slots?: boolean;
    empty_slots_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    set_requests?: boolean;
    /**
     * Defaults to `"all"`.
     */
    request_from?: RequestFromLocation;
    /**
     * Defaults to `true`.
     */
    send_to_platform?: boolean;
    /**
     * Defaults to `false`.
     */
    read_moving_from?: boolean;
    /**
     * Defaults to `false`.
     */
    read_moving_to?: boolean;
    /**
     * Defaults to `false`.
     */
    read_speed?: boolean;
    speed_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    read_damage_taken?: boolean;
    damage_taken_signal?: SignalID;
}
interface SpacePlatformTileDefinition {
    tile: LuaTilePrototype;
    position: TilePosition;
}
interface SpawnPointDefinition {
    /**
     * Evolution factor for which this weight applies.
     */
    evolution_factor: double;
    /**
     * Probability of spawning this unit at this evolution factor.
     */
    weight: double;
}
interface SpentFluidSpecification {
    name: string;
    amount: double;
    temperature: float;
}
interface SpiderEngineSpecification {
    legs: SpiderLegSpecification[];
    walking_group_overlap: float;
}
interface SpiderLegSpecification {
    /**
     * Name of the spider leg prototype.
     */
    leg: string;
    mount_position: Vector;
    ground_position: Vector;
    leg_hit_the_ground_trigger?: TriggerEffectItem[];
    leg_hit_the_ground_when_attacking_trigger?: TriggerEffectItem[];
    walking_group: uint8;
}
interface SplitterBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    set_input_side?: boolean;
    input_left_condition?: CircuitCondition;
    input_right_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    set_output_side?: boolean;
    output_left_condition?: CircuitCondition;
    output_right_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    set_filter?: boolean;
}
type SplitterPriority = 'left' | 'none' | 'right';
type SpoilPriority = 'fresh-first' | 'none' | 'spoiled-first';
interface SpoilToTriggerResult {
    /**
     * The trigger items that are run.
     */
    trigger: TriggerItem[];
    /**
     * The trigger runs (count-in-stack / items_per_trigger) times; rounded up.
     */
    items_per_trigger: uint32;
}
/**
 * It can be either the name of a {@link SpritePrototype | prototype:SpritePrototype} defined in the data stage, or a path in form "type/name" or "type.name".
 *
 * The validity of a SpritePath can be verified at runtime using {@link LuaHelpers::is_valid_sprite_path | runtime:LuaHelpers::is_valid_sprite_path}.
 * The supported types are:
 *
 * - `"item"` - for example "item/iron-plate" is the icon sprite of iron plate
 * - `"entity"` - for example "entity/small-biter" is the icon sprite of the small biter
 * - `"technology"`
 * - `"recipe"`
 * - `"fluid"`
 * - `"tile"`
 * - `"item-group"`
 * - `"virtual-signal"`
 * - `"shortcut"`
 * - `"achievement"`
 * - `"equipment"`
 * - `"ammo-category"`
 * - `"decorative"`
 * - `"space-connection"`
 * - `"space-location"`
 * - `"surface"`
 * - `"airborne-pollutant"`
 * - `"asteroid-chunk"`
 * - `"quality"`
 * - `"file"` - path to an image file located inside the current scenario. This file is not preloaded so it will be slower; for frequently used sprites, it is better to define sprite prototype and use it instead.
 * - `"utility"` - sprite defined in the utility-sprites object, these are the pictures used by the game internally for the UI.
 */
type SpritePath = string;
interface StateSteeringSettings {
    /**
     * Not including the radius of the unit.
     */
    radius: double;
    separation_factor: double;
    separation_force: double;
}
interface SteeringSettings {
    stay: StateSteeringSettings;
    move: StateSteeringSettings;
    /**
     * Used only for special "to look good" purposes (like in trailer).
     */
    force_unit_fuzzy_goto_behavior: boolean;
}
interface SurfaceCondition {
    property: string;
    min: double;
    max: double;
}
/**
 * A surface may be specified in one of three ways.
 */
type SurfaceIdentification = /**
 * It will be the index of the surface. `nauvis` has index `1`, the first surface-created surface will have index `2` and so on.
 */
uint32 | /**
 * It will be the surface name. E.g. `"nauvis"`.
 */
string | /**
 * A reference to {@link LuaSurface | runtime:LuaSurface} may be passed directly.
 */
LuaSurface;
/**
 * Surface property prototype may be specified in one of two ways.
 */
type SurfacePropertyID = /**
 * The surface property prototype.
 */
LuaSurfacePropertyPrototype | /**
 * The prototype name.
 */
string;
interface SurfaceRenderParameters {
    clouds: CloudsEffectProperties;
    fog: FogEffectProperties;
    terrain_tint_effect: GlobalTintEffectProperties;
    space_dust_background: SpaceDustEffectProperties;
    space_dust_foreground: SpaceDustEffectProperties;
    platform_backdrop: PlatformBackdrop;
}
/**
 * State of a GUI {@link switch | runtime:LuaGuiElement::switch_state}.
 */
type SwitchState = 'left' | 'right' | 'none';
interface TabAndContent {
    tab: LuaGuiElement;
    content: LuaGuiElement;
}
/**
 * A dictionary of string to the four basic Lua types: `string`, `boolean`, `number`, `table`.
 *
 * Note that the API returns tags as a simple table, meaning any modifications to it will not propagate back to the game. Thus, to modify a set of tags, the whole table needs to be written back to the respective property.
 *
 * Tables inside Tags that have numeric keys but are not sequences (e.g. `tags = {foo = {nil, "something"}}` or `tags = {bar = {[4] = "cat"}}`) will have their keys converted to strings when read back from the game (e.g. `{foo = {["2"] = "something"}}` or `{bar = {["4"] = "cat"}}`). Only sequences without gaps will have their keys maintained as numeric.
 * @example ```
{a = 1, b = true, c = "three", d = {e = "f"}}
```
 */
type Tags = Record<string, AnyBasic>;
/**
 * Target type of an {@link AmmoType | runtime:AmmoType}.
 */
type TargetType = /**
 * Fires at an entity.
 */
'entity' | /**
 * Fires directly at a position.
 */
'position' | /**
 * Fires in a direction.
 */
'direction';
/**
 * An technology prototype may be specified in one of three ways.
 */
type TechnologyID = /**
 * The technology prototype.
 */
LuaTechnologyPrototype | /**
 * Instance of the technology.
 */
LuaTechnology | /**
 * The prototype name.
 */
string;
/**
 * The effect that is applied when a technology is researched.
 */
interface BaseTechnologyModifier {
    hidden: boolean;
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    type: ModifierType;
}
/**
 * The effect that is applied when a technology is researched.
 */
type TechnologyModifier = BaseTechnologyModifier | TechnologyModifierAmmoDamage | TechnologyModifierArtilleryRange | TechnologyModifierBeaconDistribution | TechnologyModifierBeltStackSizeBonus | TechnologyModifierBulkInserterCapacityBonus | TechnologyModifierCargoLandingPadCount | TechnologyModifierChangeRecipeProductivity | TechnologyModifierCharacterBuildDistance | TechnologyModifierCharacterCraftingSpeed | TechnologyModifierCharacterHealthBonus | TechnologyModifierCharacterInventorySlotsBonus | TechnologyModifierCharacterItemDropDistance | TechnologyModifierCharacterItemPickupDistance | TechnologyModifierCharacterLogisticRequests | TechnologyModifierCharacterLogisticTrashSlots | TechnologyModifierCharacterLootPickupDistance | TechnologyModifierCharacterMiningSpeed | TechnologyModifierCharacterReachDistance | TechnologyModifierCharacterResourceReachDistance | TechnologyModifierCharacterRunningSpeed | TechnologyModifierCliffDeconstructionEnabled | TechnologyModifierCreateGhostOnEntityDeath | TechnologyModifierDeconstructionTimeToLive | TechnologyModifierFollowerRobotLifetime | TechnologyModifierGiveItem | TechnologyModifierGunSpeed | TechnologyModifierInserterStackSizeBonus | TechnologyModifierLaboratoryProductivity | TechnologyModifierLaboratorySpeed | TechnologyModifierMaxCargoBayUnloadingDistance | TechnologyModifierMaxFailedAttemptsPerTickPerConstructionQueue | TechnologyModifierMaxSuccessfulAttemptsPerTickPerConstructionQueue | TechnologyModifierMaximumFollowingRobotsCount | TechnologyModifierMiningDrillProductivityBonus | TechnologyModifierMiningWithFluid | TechnologyModifierNothing | TechnologyModifierRailPlannerAllowElevatedRails | TechnologyModifierRailSupportOnDeepOilOcean | TechnologyModifierTrainBrakingForceBonus | TechnologyModifierTurretAttack | TechnologyModifierUnlockCircuitNetwork | TechnologyModifierUnlockLogisticNetwork | TechnologyModifierUnlockQuality | TechnologyModifierUnlockRecipe | TechnologyModifierUnlockSpaceLocation | TechnologyModifierUnlockSpacePlatforms | TechnologyModifierUnlockTravelToSpacePlatforms | TechnologyModifierVehicleLogistics | TechnologyModifierWorkerRobotBattery | TechnologyModifierWorkerRobotSpeed | TechnologyModifierWorkerRobotStorage;
/**
 *
 * Applies to variant case `ammo-damage`
 */
interface TechnologyModifierAmmoDamage extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'ammo-damage';
    /**
     * The prototype name of the ammunition category that is affected.
     */
    'ammo_category': string;
    /**
     * The amount to increase the current ammo damage by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `artillery-range`
 */
interface TechnologyModifierArtilleryRange extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'artillery-range';
    /**
     * The amount to increase the current artillery range by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `beacon-distribution`
 */
interface TechnologyModifierBeaconDistribution extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'beacon-distribution';
    /**
     * The amount to increase the current beacon distribution by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `belt-stack-size-bonus`
 */
interface TechnologyModifierBeltStackSizeBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'belt-stack-size-bonus';
    /**
     * The amount to increase the current belt stack size by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `bulk-inserter-capacity-bonus`
 */
interface TechnologyModifierBulkInserterCapacityBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'bulk-inserter-capacity-bonus';
    /**
     * The amount to increase the current bulk inserter capacity by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `cargo-landing-pad-count`
 */
interface TechnologyModifierCargoLandingPadCount extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'cargo-landing-pad-count';
    /**
     * The amount to increase the current cargo landing pad count by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `change-recipe-productivity`
 */
interface TechnologyModifierChangeRecipeProductivity extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'change-recipe-productivity';
    /**
     * The amount to increase the current recipe productivity by upon researching.
     */
    'change': float;
    /**
     * The prototype name of the recipe that is affected.
     */
    'recipe': string;
}
/**
 *
 * Applies to variant case `character-build-distance`
 */
interface TechnologyModifierCharacterBuildDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-build-distance';
    /**
     * The amount to increase the current character build distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-crafting-speed`
 */
interface TechnologyModifierCharacterCraftingSpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-crafting-speed';
    /**
     * The amount to increase the current character crafting speed by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-health-bonus`
 */
interface TechnologyModifierCharacterHealthBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-health-bonus';
    /**
     * The amount to increase the current character health by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-inventory-slots-bonus`
 */
interface TechnologyModifierCharacterInventorySlotsBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-inventory-slots-bonus';
    /**
     * The amount to increase the current character inventory slots by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-item-drop-distance`
 */
interface TechnologyModifierCharacterItemDropDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-item-drop-distance';
    /**
     * The amount to increase the current character item drop distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-item-pickup-distance`
 */
interface TechnologyModifierCharacterItemPickupDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-item-pickup-distance';
    /**
     * The amount to increase the current character item pickup distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-logistic-requests`
 */
interface TechnologyModifierCharacterLogisticRequests extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-logistic-requests';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `character-logistic-trash-slots`
 */
interface TechnologyModifierCharacterLogisticTrashSlots extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-logistic-trash-slots';
    /**
     * The amount to increase the current character logistic trash slots by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-loot-pickup-distance`
 */
interface TechnologyModifierCharacterLootPickupDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-loot-pickup-distance';
    /**
     * The amount to increase the current character loot pickup distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-mining-speed`
 */
interface TechnologyModifierCharacterMiningSpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-mining-speed';
    /**
     * The amount to increase the current character mining speed by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-reach-distance`
 */
interface TechnologyModifierCharacterReachDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-reach-distance';
    /**
     * The amount to increase the current character reach distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-resource-reach-distance`
 */
interface TechnologyModifierCharacterResourceReachDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-resource-reach-distance';
    /**
     * The amount to increase the current character resource reach distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `character-running-speed`
 */
interface TechnologyModifierCharacterRunningSpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'character-running-speed';
    /**
     * The amount to increase the current character running speed by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `cliff-deconstruction-enabled`
 */
interface TechnologyModifierCliffDeconstructionEnabled extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'cliff-deconstruction-enabled';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `create-ghost-on-entity-death`
 */
interface TechnologyModifierCreateGhostOnEntityDeath extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'create-ghost-on-entity-death';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `deconstruction-time-to-live`
 */
interface TechnologyModifierDeconstructionTimeToLive extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'deconstruction-time-to-live';
    /**
     * The amount of time to live for deconstruction items in ticks.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `follower-robot-lifetime`
 */
interface TechnologyModifierFollowerRobotLifetime extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'follower-robot-lifetime';
    /**
     * The amount to increase the current follower robot lifetime by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `give-item`
 */
interface TechnologyModifierGiveItem extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'give-item';
    /**
     * The amount of the item that is given upon researching.
     */
    'count': uint32;
    /**
     * The prototype name of the item that is given.
     */
    'item': string;
    /**
     * The prototype name of quality of the item that is given.
     */
    'quality': string;
}
/**
 *
 * Applies to variant case `gun-speed`
 */
interface TechnologyModifierGunSpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'gun-speed';
    /**
     * The prototype name of the ammunition category that is affected.
     */
    'ammo_category': string;
    /**
     * The amount to increase the current gun speed by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `inserter-stack-size-bonus`
 */
interface TechnologyModifierInserterStackSizeBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'inserter-stack-size-bonus';
    /**
     * The amount to increase the current inserter stack size by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `laboratory-productivity`
 */
interface TechnologyModifierLaboratoryProductivity extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'laboratory-productivity';
    /**
     * The amount to increase the current laboratory productivity by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `laboratory-speed`
 */
interface TechnologyModifierLaboratorySpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'laboratory-speed';
    /**
     * The amount to increase the current laboratory speed by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `max-cargo-bay-unloading-distance`
 */
interface TechnologyModifierMaxCargoBayUnloadingDistance extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'max-cargo-bay-unloading-distance';
    /**
     * The amount to increase the current max cargo bay unloading distance by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `max-failed-attempts-per-tick-per-construction-queue`
 */
interface TechnologyModifierMaxFailedAttemptsPerTickPerConstructionQueue extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'max-failed-attempts-per-tick-per-construction-queue';
    /**
     * The maximum number of failed attempts per tick per construction queue.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `max-successful-attempts-per-tick-per-construction-queue`
 */
interface TechnologyModifierMaxSuccessfulAttemptsPerTickPerConstructionQueue extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'max-successful-attempts-per-tick-per-construction-queue';
    /**
     * The maximum number of successful attempts per tick per construction queue.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `maximum-following-robots-count`
 */
interface TechnologyModifierMaximumFollowingRobotsCount extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'maximum-following-robots-count';
    /**
     * The amount to increase the current maximum following robots count by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `mining-drill-productivity-bonus`
 */
interface TechnologyModifierMiningDrillProductivityBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'mining-drill-productivity-bonus';
    /**
     * The amount to increase the current mining drill productivity by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `mining-with-fluid`
 */
interface TechnologyModifierMiningWithFluid extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'mining-with-fluid';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `nothing`
 */
interface TechnologyModifierNothing extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'nothing';
    /**
     * The description text for this modifier.
     */
    'effect_description': LocalisedString;
}
/**
 *
 * Applies to variant case `rail-planner-allow-elevated-rails`
 */
interface TechnologyModifierRailPlannerAllowElevatedRails extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'rail-planner-allow-elevated-rails';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `rail-support-on-deep-oil-ocean`
 */
interface TechnologyModifierRailSupportOnDeepOilOcean extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'rail-support-on-deep-oil-ocean';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `train-braking-force-bonus`
 */
interface TechnologyModifierTrainBrakingForceBonus extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'train-braking-force-bonus';
    /**
     * The amount to increase the current train braking force by upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `turret-attack`
 */
interface TechnologyModifierTurretAttack extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'turret-attack';
    /**
     * The amount to increase the current turret attack by upon researching.
     */
    'modifier': double;
    /**
     * The prototype name of the turret that is affected.
     */
    'turret_id': string;
}
/**
 *
 * Applies to variant case `unlock-circuit-network`
 */
interface TechnologyModifierUnlockCircuitNetwork extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-circuit-network';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `unlock-logistic-network`
 */
interface TechnologyModifierUnlockLogisticNetwork extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-logistic-network';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `unlock-quality`
 */
interface TechnologyModifierUnlockQuality extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-quality';
    /**
     * The prototype name of the quality that is unlocked upon researching.
     */
    'quality': string;
}
/**
 *
 * Applies to variant case `unlock-recipe`
 */
interface TechnologyModifierUnlockRecipe extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-recipe';
    /**
     * The prototype name of the recipe that is unlocked upon researching.
     */
    'recipe': string;
}
/**
 *
 * Applies to variant case `unlock-space-location`
 */
interface TechnologyModifierUnlockSpaceLocation extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-space-location';
    /**
     * The prototype name of the space location that is unlocked upon researching.
     */
    'space_location': string;
}
/**
 *
 * Applies to variant case `unlock-space-platforms`
 */
interface TechnologyModifierUnlockSpacePlatforms extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-space-platforms';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `unlock-travel-to-space-platforms`
 */
interface TechnologyModifierUnlockTravelToSpacePlatforms extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'unlock-travel-to-space-platforms';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `vehicle-logistics`
 */
interface TechnologyModifierVehicleLogistics extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'vehicle-logistics';
    /**
     * The state this modifier will be in upon researching.
     */
    'modifier': boolean;
}
/**
 *
 * Applies to variant case `worker-robot-battery`
 */
interface TechnologyModifierWorkerRobotBattery extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'worker-robot-battery';
    /**
     * The amount to increase the current worker robot battery by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `worker-robot-speed`
 */
interface TechnologyModifierWorkerRobotSpeed extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'worker-robot-speed';
    /**
     * The amount to increase the current worker robot speed  by upon researching.
     */
    'modifier': double;
}
/**
 *
 * Applies to variant case `worker-robot-storage`
 */
interface TechnologyModifierWorkerRobotStorage extends BaseTechnologyModifier {
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    'type': 'worker-robot-storage';
    /**
     * The amount to increase the current worker robot storage by upon researching.
     */
    'modifier': double;
}
interface BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'enabled' | 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'upgrade' | 'visible-when-disabled' | 'has-effects' | 'has-prerequisites' | 'research-unit-ingredient' | 'unlocks-recipe' | 'level' | 'max-level' | 'time';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type TechnologyPrototypeFilter = BaseTechnologyPrototypeFilter | TechnologyPrototypeFilterLevel | TechnologyPrototypeFilterMaxLevel | TechnologyPrototypeFilterResearchUnitIngredient | TechnologyPrototypeFilterTime | TechnologyPrototypeFilterUnlocksRecipe;
/**
 *
 * Applies to variant case `level`
 */
interface TechnologyPrototypeFilterLevel extends BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'level';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `max-level`
 */
interface TechnologyPrototypeFilterMaxLevel extends BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'max-level';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `research-unit-ingredient`
 */
interface TechnologyPrototypeFilterResearchUnitIngredient extends BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'research-unit-ingredient';
    /**
     * The research ingredient to check.
     */
    'ingredient': string;
}
/**
 *
 * Applies to variant case `time`
 */
interface TechnologyPrototypeFilterTime extends BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'time';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': uint32;
}
/**
 *
 * Applies to variant case `unlocks-recipe`
 */
interface TechnologyPrototypeFilterUnlocksRecipe extends BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'unlocks-recipe';
    /**
     * The recipe to check.
     */
    'recipe': string;
}
interface TerritorySettings {
    units: string[];
    territory_index_expression: string;
    territory_variation_expression: string;
    minimum_territory_size: uint32;
}
type TerritoryVisibilityCondition = 'never' | 'has-unit' | 'always';
/**
 * The text is aligned so that the target position is at the given side of the text.
 *
 * For example, `"right"` aligned text means the right side of the text is at the target position. Or in other words, the target is on the right of the text.
 */
type TextAlign = 'left' | 'right' | 'center';
interface ThrusterPerformancePoint {
    fluid_volume: double;
    fluid_usage: double;
    effectivity: double;
}
interface Tile {
    /**
     * The position of the tile.
     */
    position: TilePosition;
    /**
     * The prototype name of the tile.
     */
    name: string;
}
/**
 * A runtime representation of {@link TileBuildabilityRule | prototype:TileBuildabilityRule}.
 */
interface TileBuildabilityRule {
    /**
     * The area that this rule applies to.
     */
    area: BoundingBox;
    /**
     * The tiles that this rule collides with.
     */
    colliding_tiles: CollisionMask;
    /**
     * The tiles that this rule requires to be present.
     */
    required_tiles: CollisionMask;
    /**
     * If the entity should be removed upon collision.
     */
    remove_on_collision: boolean;
}
interface TileCollisionMask {
    /**
     * Every key in the dictionary is the name of one {@link layer | runtime:LuaCollisionLayerPrototype} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    layers: Record<string, true>;
}
/**
 * A tile may be specified in one of three ways.
 */
type TileID = /**
 * By tile prototype.
 */
LuaTilePrototype | /**
 * By instance of tile.
 */
LuaTile | /**
 * By name of the tile prototype.
 */
string;
/**
 * Coordinates of a tile on a {@link LuaSurface | runtime:LuaSurface} where each integer `x`/`y` represents a different tile. This uses the same format as {@link MapPosition | runtime:MapPosition}, except it rounds any non-integer `x`/`y` down to whole numbers. It can be specified either with or without explicit keys.
 */
type TilePosition = {
    x: int32;
    y: int32;
} | [
    int32,
    int32
];
interface BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'minable' | 'autoplace' | 'blueprintable' | 'item-to-place' | 'collision-mask' | 'walking-speed-modifier' | 'vehicle-friction-modifier' | 'decorative-removal-probability' | 'absorptions-per-second';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
type TilePrototypeFilter = BaseTilePrototypeFilter | TilePrototypeFilterAbsorptionsPerSecond | TilePrototypeFilterCollisionMask | TilePrototypeFilterDecorativeRemovalProbability | TilePrototypeFilterVehicleFrictionModifier | TilePrototypeFilterWalkingSpeedModifier;
/**
 *
 * Applies to variant case `absorptions-per-second`
 */
interface TilePrototypeFilterAbsorptionsPerSecond extends BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'absorptions-per-second';
    'comparison': ComparatorString;
    /**
     * The name of a pollutant type to check.
     */
    'pollutant': string;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `collision-mask`
 */
interface TilePrototypeFilterCollisionMask extends BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'collision-mask';
    /**
     * Name of one {@link layer | runtime:LuaCollisionLayerPrototype} or a full collision mask.
     */
    'mask': CollisionLayerID | CollisionMask;
    /**
     * How to filter.
     */
    'mask_mode': 'collides' | 'layers-equals' | 'contains-any' | 'contains-all';
}
/**
 *
 * Applies to variant case `decorative-removal-probability`
 */
interface TilePrototypeFilterDecorativeRemovalProbability extends BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'decorative-removal-probability';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': float;
}
/**
 *
 * Applies to variant case `vehicle-friction-modifier`
 */
interface TilePrototypeFilterVehicleFrictionModifier extends BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'vehicle-friction-modifier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
/**
 *
 * Applies to variant case `walking-speed-modifier`
 */
interface TilePrototypeFilterWalkingSpeedModifier extends BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    'filter': 'walking-speed-modifier';
    'comparison': ComparatorString;
    /**
     * The value to compare against.
     */
    'value': double;
}
interface TileSearchFilters {
    area?: BoundingBox;
    /**
     * Ignored if not given with radius.
     */
    position?: MapPosition;
    /**
     * If given with position, will return all tiles within the radius of the position.
     */
    radius?: double;
    /**
     * An empty array means nothing matches the name filter.
     */
    name?: TileID | TileID[];
    limit?: uint32;
    has_hidden_tile?: boolean;
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    has_double_hidden_tile?: boolean;
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    has_tile_ghost?: boolean;
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    to_be_deconstructed?: boolean;
    collision_mask?: CollisionLayerID | CollisionLayerID[] | Record<CollisionLayerID, true>;
    force?: ForceSet;
    /**
     * If the filters should be inverted.
     */
    invert?: boolean;
}
interface TrainFilter {
    /**
     * Train ID filter
     */
    train_id?: uint32;
    /**
     * Surface the train must be on in order to pass
     */
    surface?: SurfaceIdentification;
    /**
     * Train must contain at least one rolling stock of this force to pass
     */
    force?: ForceID;
    /**
     * Train must contain a rolling stock of any of provided prototype to pass
     */
    stock?: EntityID | EntityID[];
    /**
     * Train must have at least that many stocks to pass
     */
    min_stocks?: uint32;
    /**
     * Train must have at most that many stocks to pass
     */
    max_stocks?: uint32;
    /**
     * Checks if train is moving (has speed != 0) or not moving.
     */
    is_moving?: boolean;
    /**
     * Checks if train has a passenger.
     */
    has_passenger?: boolean;
    /**
     * Checks if train is in manual controller.
     */
    is_manual?: boolean;
    /**
     * Train must belong to a group of a given name.
     */
    group?: string;
}
interface TrainPathAllGoalsResult {
    /**
     * Amount of goals that are accessible.
     */
    amount_accessible: uint32;
    /**
     * Array of the same length as requested goals: each field will tell if related goal is accessible for the train.
     */
    accessible: boolean[];
    /**
     * Array of the same length as requested goals. Only present if request type was `"all-goals-penalties"`.
     */
    penalties?: double[];
    /**
     * Amount of steps pathfinder performed. This is a measure of how expensive this search was.
     */
    steps_count: uint32;
}
interface TrainPathFinderConstants {
    train_stop_penalty: uint32;
    stopped_manually_controlled_train_penalty: uint32;
    stopped_manually_controlled_train_without_passenger_penalty: uint32;
    signal_reserved_by_circuit_network_penalty: uint32;
    train_in_station_penalty: uint32;
    train_in_station_with_no_other_valid_stops_in_schedule: uint32;
    train_arriving_to_station_penalty: uint32;
    train_arriving_to_signal_penalty: uint32;
    train_waiting_at_signal_penalty: uint32;
    train_waiting_at_signal_tick_multiplier_penalty: float;
    train_with_no_path_penalty: uint32;
    train_auto_without_schedule_penalty: uint32;
}
type TrainPathFinderGoal = TrainStopGoal | RailEndGoal | LuaRailEnd | /**
 * Only if it points at train-stop that is connected to a rail.
 */
LuaEntity;
interface TrainPathFinderOneGoalResult {
    /**
     * True if found path.
     */
    found_path: boolean;
    /**
     * If path was found, provides index of the specific goal to which the path goes to.
     */
    goal_index?: uint32;
    /**
     * If path was found, provides index of the specific start from which the path to target goes from
     */
    start_index?: uint32;
    /**
     * Penalty of the path to goal if path was found.
     */
    penalty?: double;
    /**
     * If path was found, tells if the path was reached from the train's front end or from {@link RailEndStart | runtime:RailEndStart} with {@link RailEndStart::is_front | runtime:RailEndStart::is_front} set.
     */
    is_front?: boolean;
    /**
     * If path was found and search was of type `"path"`, provides total length of all rails of the path.
     */
    total_length?: double;
    /**
     * Only if search was of type `"path"`, `return_path` was set to true and path was found. Contains all rails in order that are part of the found path.
     */
    path?: LuaEntity[];
    /**
     * Amount of steps pathfinder performed. This is a measure of how expensive this search was.
     */
    steps_count: uint32;
}
/**
 * A {@link string | runtime:string} specifying the type of request for {@link LuaTrainManager::request_train_path | runtime:LuaTrainManager::request_train_path}.
 */
type TrainPathRequestType = /**
 * The method will return {@link TrainPathFinderOneGoalResult | runtime:TrainPathFinderOneGoalResult}.
 */
'path' | /**
 * The method will return {@link TrainPathFinderOneGoalResult | runtime:TrainPathFinderOneGoalResult}.
 */
'any-goal-accessible' | /**
 * The method will return {@link TrainPathAllGoalsResult | runtime:TrainPathAllGoalsResult}.
 */
'all-goals-accessible' | /**
 * The method will return {@link TrainPathAllGoalsResult | runtime:TrainPathAllGoalsResult} with `penalties`.
 */
'all-goals-penalties';
interface TrainSchedule {
    /**
     * Index of the currently active record
     */
    current: uint32;
    records: ScheduleRecord[];
}
interface TrainStopBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `true`.
     */
    send_to_train?: boolean;
    /**
     * Defaults to `false`.
     */
    read_from_train?: boolean;
    /**
     * Defaults to `false`.
     */
    read_stopped_train?: boolean;
    train_stopped_signal: SignalID;
    /**
     * Defaults to `false`.
     */
    set_trains_limit?: boolean;
    trains_limit_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    read_trains_count?: boolean;
    trains_count_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    set_priority?: boolean;
    priority_signal?: SignalID;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface TrainStopFilter {
    /**
     * Surface the train stop must be on in order to pass
     */
    surface?: SurfaceIdentification;
    /**
     * ForceID the train stop must have to pass
     */
    force?: ForceID;
    /**
     * Checks if train stop is full (trains count >= trains limit or disabled) or not full.
     */
    is_full?: boolean;
    /**
     * Checks if train stop has a rail next to it.
     */
    is_connected_to_rail?: boolean;
    /**
     * If given, only train stops of this type will pass
     */
    type?: EntityID | EntityID[];
    /**
     * Train stop must belong to given station name to pass
     */
    station_name?: string | string[];
    /**
     * If train stop has limit set by control behavior
     */
    limit_set_by_control_behavior?: boolean;
    /**
     * If train stop is disabled by a control behavior
     */
    is_disabled?: boolean;
}
interface TrainStopGoal {
    /**
     * Train stop target. Must be connected to rail ({@link LuaEntity::connected_rail | runtime:LuaEntity::connected_rail} returns valid LuaEntity).
     */
    train_stop: LuaEntity;
    /**
     * Goal priority. If not provided, defaults to {@link LuaEntity::train_stop_priority | runtime:LuaEntity::train_stop_priority} of provided train_stop.
     */
    priority?: uint8;
}
interface TrainVisualizationConstants {
    not_last_box_color: Color;
    last_box_color: Color;
    reverse_box_color: Color;
    last_reverse_box_color: Color;
    box_width: float;
    box_length: float;
    joint_distance: float;
    connection_distance: float;
    final_margin: float;
    stock_number_scale: float;
}
interface TransportBeltBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    circuit_read_hand_contents: boolean;
    circuit_contents_read_mode: defines.control_behavior.transport_belt.content_read_mode;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface BaseTriggerDelivery {
    type: 'instant' | 'projectile' | 'beam' | 'stream' | 'artillery' | 'chain' | 'delayed';
    source_effects: TriggerEffectItem[];
    target_effects: TriggerEffectItem[];
}
type TriggerDelivery = BaseTriggerDelivery | TriggerDeliveryArtillery | TriggerDeliveryBeam | TriggerDeliveryChain | TriggerDeliveryDelayed | TriggerDeliveryProjectile | TriggerDeliveryStream;
/**
 *
 * Applies to variant case `artillery`
 */
interface TriggerDeliveryArtillery extends BaseTriggerDelivery {
    'type': 'artillery';
    'direction_deviation': float;
    'projectile': string;
    'range_deviation': float;
    'starting_speed': float;
    'starting_speed_deviation': float;
    'trigger_fired_artillery': boolean;
}
/**
 *
 * Applies to variant case `beam`
 */
interface TriggerDeliveryBeam extends BaseTriggerDelivery {
    'type': 'beam';
    'add_to_shooter': boolean;
    'beam': string;
    'destroy_with_source_or_target': boolean;
    'duration': uint32;
    'max_length': uint32;
    'source_offset': Vector;
}
/**
 *
 * Applies to variant case `chain`
 */
interface TriggerDeliveryChain extends BaseTriggerDelivery {
    'type': 'chain';
    'chain': string;
}
/**
 *
 * Applies to variant case `delayed`
 */
interface TriggerDeliveryDelayed extends BaseTriggerDelivery {
    'type': 'delayed';
    'delayed_trigger': string;
}
/**
 *
 * Applies to variant case `projectile`
 */
interface TriggerDeliveryProjectile extends BaseTriggerDelivery {
    'type': 'projectile';
    'direction_deviation': float;
    'inherit_speed': boolean;
    'max_range': double;
    'min_range': double;
    'projectile': string;
    'range_deviation': float;
    'starting_speed': float;
    'starting_speed_deviation': float;
}
/**
 *
 * Applies to variant case `stream`
 */
interface TriggerDeliveryStream extends BaseTriggerDelivery {
    'type': 'stream';
    'source_offset': Vector;
    'stream': string;
}
interface BaseTriggerEffectItem {
    type: TriggerEffectItemType;
    repeat_count: uint16;
    repeat_count_deviation: uint16;
    probability: float;
    affects_target: boolean;
    show_in_tooltip: boolean;
    damage_type_filters?: DamageTypeFilters;
}
type TriggerEffectItem = BaseTriggerEffectItem | TriggerEffectItemActivateImpact | TriggerEffectItemCameraEffect | TriggerEffectItemCreateAsteroidChunk | TriggerEffectItemCreateDecorative | TriggerEffectItemCreateEntity | TriggerEffectItemCreateExplosion | TriggerEffectItemCreateFire | TriggerEffectItemCreateParticle | TriggerEffectItemCreatePollution | TriggerEffectItemCreateSmoke | TriggerEffectItemCreateSticker | TriggerEffectItemCreateTrivialSmoke | TriggerEffectItemDamage | TriggerEffectItemDamageTile | TriggerEffectItemDestroyCliffs | TriggerEffectItemDestroyDecoratives | TriggerEffectItemInsertItem | TriggerEffectItemInvokeTileTrigger | TriggerEffectItemNestedResult | TriggerEffectItemPlaySound | TriggerEffectItemPushBack | TriggerEffectItemScript | TriggerEffectItemSetTile | TriggerEffectItemShowExplosionOnChart;
/**
 *
 * Applies to variant case `activate-impact`
 */
interface TriggerEffectItemActivateImpact extends BaseTriggerEffectItem {
    'type': 'activate-impact';
    'deliver_category': string;
}
/**
 *
 * Applies to variant case `camera-effect`
 */
interface TriggerEffectItemCameraEffect extends BaseTriggerEffectItem {
    'type': 'camera-effect';
    'delay': uint8;
    'duration': uint8;
    'ease_in_duration': uint8;
    'ease_out_duration': uint8;
    'full_strength_max_distance': uint16;
    'max_distance': uint16;
    'strength': float;
}
/**
 *
 * Applies to variant case `create-asteroid-chunk`
 */
interface TriggerEffectItemCreateAsteroidChunk extends BaseTriggerEffectItem {
    'type': 'create-asteroid-chunk';
    'asteroid_name': string;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
}
/**
 *
 * Applies to variant case `create-decorative`
 */
interface TriggerEffectItemCreateDecorative extends BaseTriggerEffectItem {
    'type': 'create-decorative';
    'apply_projection': boolean;
    'decorative': string;
    'radius_curve': float;
    'spawn_max': uint16;
    'spawn_max_radius': float;
    'spawn_min': uint16;
    'spawn_min_radius': float;
    'spread_evenly': boolean;
}
/**
 *
 * Applies to variant case `create-entity`
 */
interface TriggerEffectItemCreateEntity extends BaseTriggerEffectItem {
    'type': 'create-entity';
    'abort_if_over_space': boolean;
    'as_enemy': boolean;
    'check_buildability': boolean;
    'entity_name': string;
    'find_non_colliding_position': boolean;
    'ignore_no_enemies_mode': boolean;
    'non_colliding_fail_result'?: TriggerItem[];
    'non_colliding_search_precision': double;
    'non_colliding_search_radius': double;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'only_when_visible': boolean;
    'protected': boolean;
    'rotate_offsets': boolean;
    'tile_collision_mask': CollisionMask;
    'trigger_created_entity': boolean;
}
/**
 *
 * Applies to variant case `create-explosion`
 */
interface TriggerEffectItemCreateExplosion extends BaseTriggerEffectItem {
    'type': 'create-explosion';
    'abort_if_over_space': boolean;
    'as_enemy': boolean;
    'check_buildability': boolean;
    'cycle_while_moving': boolean;
    'entity_name': string;
    'find_non_colliding_position': boolean;
    'ignore_no_enemies_mode': boolean;
    'inherit_movement_distance_from_projectile': boolean;
    'max_movement_distance': float;
    'max_movement_distance_deviation': float;
    'non_colliding_fail_result'?: TriggerItem[];
    'non_colliding_search_precision': double;
    'non_colliding_search_radius': double;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'only_when_visible': boolean;
    'protected': boolean;
    'rotate_offsets': boolean;
    'tile_collision_mask': CollisionMask;
    'trigger_created_entity': boolean;
}
/**
 *
 * Applies to variant case `create-fire`
 */
interface TriggerEffectItemCreateFire extends BaseTriggerEffectItem {
    'type': 'create-fire';
    'abort_if_over_space': boolean;
    'as_enemy': boolean;
    'check_buildability': boolean;
    'entity_name': string;
    'find_non_colliding_position': boolean;
    'ignore_no_enemies_mode': boolean;
    'initial_ground_flame_count'?: uint8;
    'non_colliding_fail_result'?: TriggerItem[];
    'non_colliding_search_precision': double;
    'non_colliding_search_radius': double;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'only_when_visible': boolean;
    'protected': boolean;
    'rotate_offsets': boolean;
    'tile_collision_mask': CollisionMask;
    'trigger_created_entity': boolean;
}
/**
 *
 * Applies to variant case `create-particle`
 */
interface TriggerEffectItemCreateParticle extends BaseTriggerEffectItem {
    'type': 'create-particle';
    'apply_tile_tint'?: ApplyTileTint;
    'frame_speed': float;
    'frame_speed_deviation': float;
    'initial_height': float;
    'initial_height_deviation': float;
    'initial_vertical_speed': float;
    'initial_vertical_speed_deviation': float;
    'movement_multiplier': float;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'only_when_visible': boolean;
    'particle_name': string;
    'rotate_offsets': boolean;
    'speed_from_center': float;
    'speed_from_center_deviation': float;
    'tail_length'?: uint8;
    'tail_length_deviation'?: uint8;
    'tail_width'?: float;
    'tile_collision_mask': CollisionMask;
    'tint'?: Color;
}
/**
 *
 * Applies to variant case `create-pollution`
 */
interface TriggerEffectItemCreatePollution extends BaseTriggerEffectItem {
    'type': 'create-pollution';
    'amount': double;
    'entity'?: string;
    'use_entity_from_trigger': boolean;
}
/**
 *
 * Applies to variant case `create-smoke`
 */
interface TriggerEffectItemCreateSmoke extends BaseTriggerEffectItem {
    'type': 'create-smoke';
    'abort_if_over_space': boolean;
    'as_enemy': boolean;
    'check_buildability': boolean;
    'entity_name': string;
    'find_non_colliding_position': boolean;
    'ignore_no_enemies_mode': boolean;
    'initial_height': float;
    'non_colliding_fail_result'?: TriggerItem[];
    'non_colliding_search_precision': double;
    'non_colliding_search_radius': double;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'only_when_visible': boolean;
    'protected': boolean;
    'rotate_offsets': boolean;
    'speed': Vector;
    'speed_from_center': float;
    'speed_from_center_deviation': float;
    'speed_multiplier': float;
    'speed_multiplier_deviation': float;
    'starting_frame': float;
    'starting_frame_deviation': float;
    'tile_collision_mask': CollisionMask;
    'trigger_created_entity': boolean;
}
/**
 *
 * Applies to variant case `create-sticker`
 */
interface TriggerEffectItemCreateSticker extends BaseTriggerEffectItem {
    'type': 'create-sticker';
    'sticker': string;
    'trigger_created_entity': boolean;
}
/**
 *
 * Applies to variant case `create-trivial-smoke`
 */
interface TriggerEffectItemCreateTrivialSmoke extends BaseTriggerEffectItem {
    'type': 'create-trivial-smoke';
    'initial_height': float;
    'max_radius'?: float;
    'offset_deviation': BoundingBox;
    'offsets': Vector[];
    'smoke_name': string;
    'speed': Vector;
    'speed_from_center': float;
    'speed_from_center_deviation': float;
    'speed_multiplier': float;
    'speed_multiplier_deviation': float;
    'starting_frame': float;
    'starting_frame_deviation': float;
}
/**
 *
 * Applies to variant case `damage`
 */
interface TriggerEffectItemDamage extends BaseTriggerEffectItem {
    'type': 'damage';
    'apply_damage_to_trees': boolean;
    'damage': DamageParameters;
    'lower_damage_modifier': float;
    'lower_distance_threshold': uint16;
    'upper_damage_modifier': float;
    'upper_distance_threshold': uint16;
    'use_substitute': boolean;
    'vaporize': boolean;
}
/**
 *
 * Applies to variant case `damage-tile`
 */
interface TriggerEffectItemDamageTile extends BaseTriggerEffectItem {
    'type': 'damage-tile';
    'damage': DamageParameters;
    'radius': float;
}
/**
 *
 * Applies to variant case `destroy-cliffs`
 */
interface TriggerEffectItemDestroyCliffs extends BaseTriggerEffectItem {
    'type': 'destroy-cliffs';
    'radius': float;
}
/**
 *
 * Applies to variant case `destroy-decoratives`
 */
interface TriggerEffectItemDestroyDecoratives extends BaseTriggerEffectItem {
    'type': 'destroy-decoratives';
    'decoratives_with_trigger_only': boolean;
    'from_render_layer': RenderLayer;
    'include_decals': boolean;
    'include_soft_decoratives': boolean;
    'invoke_decorative_trigger': boolean;
    'radius': float;
    'to_render_layer': RenderLayer;
}
/**
 *
 * Applies to variant case `insert-item`
 */
interface TriggerEffectItemInsertItem extends BaseTriggerEffectItem {
    'type': 'insert-item';
    'count': ItemCountType;
    'item': string;
    'quality': string;
}
/**
 *
 * Applies to variant case `invoke-tile-trigger`
 */
interface TriggerEffectItemInvokeTileTrigger extends BaseTriggerEffectItem {
    'type': 'invoke-tile-trigger';
    'tile_collision_mask': CollisionMask;
}
/**
 *
 * Applies to variant case `nested-result`
 */
interface TriggerEffectItemNestedResult extends BaseTriggerEffectItem {
    'type': 'nested-result';
    'action': TriggerItem[];
}
/**
 *
 * Applies to variant case `play-sound`
 */
interface TriggerEffectItemPlaySound extends BaseTriggerEffectItem {
    'type': 'play-sound';
    'max_distance': float;
    'min_distance': float;
    'play_on_target_position': boolean;
}
/**
 *
 * Applies to variant case `push-back`
 */
interface TriggerEffectItemPushBack extends BaseTriggerEffectItem {
    'type': 'push-back';
    'distance': float;
}
/**
 *
 * Applies to variant case `script`
 */
interface TriggerEffectItemScript extends BaseTriggerEffectItem {
    'type': 'script';
    'effect_id': string;
}
/**
 *
 * Applies to variant case `set-tile`
 */
interface TriggerEffectItemSetTile extends BaseTriggerEffectItem {
    'type': 'set-tile';
    'apply_on_space_platform': boolean;
    'apply_projection': boolean;
    'radius': float;
    'tile_collision_mask': CollisionMask;
    'tile_name': string;
}
/**
 *
 * Applies to variant case `show-explosion-on-chart`
 */
interface TriggerEffectItemShowExplosionOnChart extends BaseTriggerEffectItem {
    'type': 'show-explosion-on-chart';
    'scale': float;
}
/**
 * Used by {@link TriggerEffectItem | runtime:TriggerEffectItem}.
 */
type TriggerEffectItemType = 'damage' | 'damage-tile' | 'create-entity' | 'create-explosion' | 'create-fire' | 'create-smoke' | 'create-trivial-smoke' | 'create-asteroid-chunk' | 'create-particle' | 'create-sticker' | 'create-decorative' | 'nested-result' | 'play-sound' | 'push-back' | 'destroy-cliffs' | 'show-explosion-on-chart' | 'insert-item' | 'script' | 'set-tile' | 'invoke-tile-trigger' | 'destroy-decoratives' | 'camera-effect' | 'activate-impact' | 'create-pollution';
interface TriggerEffectWithCooldown {
    /**
     * The travel distance between triggers that the triggerer must travel between effects.
     */
    distance_cooldown: double;
    /**
     * The travel distance between triggers that the triggerer must travel between effects.
     */
    initial_distance_cooldown: double;
    /**
     * The number of ticks that elapse between triggers.
     */
    time_cooldown: MapTick;
    /**
     * The initial amount of time to wait before triggering the effect for the first time.
     */
    initial_time_cooldown: MapTick;
    effect: TriggerEffectItem[];
}
interface BaseTriggerItem {
    type: 'direct' | 'area' | 'line' | 'cluster';
    action_delivery?: TriggerDelivery[];
    /**
     * The trigger will only affect entities that contain any of these flags.
     */
    entity_flags?: EntityPrototypeFlags;
    ignore_collision_condition: boolean;
    /**
     * The trigger will only affect entities that would collide with given collision mask.
     */
    collision_mask: CollisionMask;
    trigger_target_mask: TriggerTargetMask;
    /**
     * If `"enemy"`, the trigger will only affect entities whose force is different from the attacker's and for which there is no cease-fire set. `"ally"` is the opposite of `"enemy"`.
     */
    force: ForceCondition;
    repeat_count: uint32;
    probability: float;
}
type TriggerItem = BaseTriggerItem | TriggerItemArea | TriggerItemCluster | TriggerItemDirect | TriggerItemLine;
/**
 *
 * Applies to variant case `area`
 */
interface TriggerItemArea extends BaseTriggerItem {
    'type': 'area';
    'collision_mode': 'distance-from-collision-box' | 'distance-from-center';
    'radius': double;
    'show_in_tooltip': boolean;
    'target_enemies': boolean;
    'target_entities': boolean;
    'trigger_from_target': boolean;
}
/**
 *
 * Applies to variant case `cluster`
 */
interface TriggerItemCluster extends BaseTriggerItem {
    'type': 'cluster';
    'cluster_count': uint32;
    'distance': float;
    'distance_deviation': float;
}
/**
 *
 * Applies to variant case `direct`
 */
interface TriggerItemDirect extends BaseTriggerItem {
    'type': 'direct';
    'filter_enabled': boolean;
}
/**
 *
 * Applies to variant case `line`
 */
interface TriggerItemLine extends BaseTriggerItem {
    'type': 'line';
    'range': double;
    'range_effects': TriggerEffectItem[];
    'width': double;
}
interface TriggerModifierData {
    damage_modifier?: float;
    damage_addition?: float;
    radius_modifier?: float;
}
/**
 * A set of trigger target masks.
 */
type TriggerTargetMask = Record<string, true>;
/**
 * A trivial smoke prototype may be specified in one of two ways.
 */
type TrivialSmokeID = /**
 * The trivial smoke prototype.
 */
LuaTrivialSmokePrototype | /**
 * The prototype name.
 */
string;
interface TurretBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    /**
     * Defaults to `false`.
     */
    set_priority_list?: boolean;
    /**
     * Defaults to `false`.
     */
    set_ignore_unlisted_targets?: boolean;
    /**
     * Defaults to `false`.
     */
    read_ammo?: boolean;
    ignore_unlisted_targets_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    circuit_enabled?: boolean;
    circuit_condition?: CircuitCondition;
    /**
     * Defaults to `false`.
     */
    connect_to_logistic_network?: boolean;
    logistic_condition?: CircuitCondition;
}
interface BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    type: 'built-entity' | 'built-tile' | 'copy-entity-settings' | 'removed-entity' | 'removed-tile' | 'upgraded-entity' | 'upgraded-modules' | 'wire-added' | 'wire-removed' | 'rotated-entity';
    /**
     * The tags attached to the undo action, if any.
     */
    tags?: Tags;
}
type UndoRedoAction = BaseUndoRedoAction | UndoRedoActionBuiltEntity | UndoRedoActionBuiltTile | UndoRedoActionCopyEntitySettings | UndoRedoActionRemovedEntity | UndoRedoActionRemovedTile | UndoRedoActionRotatedEntity | UndoRedoActionUpgradedEntity | UndoRedoActionUpgradedModules | UndoRedoActionWireAdded | UndoRedoActionWireRemoved;
/**
 *
 * Applies to variant case `built-entity`
 */
interface UndoRedoActionBuiltEntity extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'built-entity';
    /**
     * The surface of the built entity.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the built entity.
     */
    'target': BlueprintEntity;
}
/**
 *
 * Applies to variant case `built-tile`
 */
interface UndoRedoActionBuiltTile extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'built-tile';
    /**
     * The prototype name of the newly built tile.
     */
    'new_tile': string;
    /**
     * The position of the newly built tile.
     */
    'position': TilePosition;
    /**
     * The prototype name of the replaced tile, if any was replaced.
     */
    'previous_tile'?: string;
    /**
     * The surface on which the tile was built.
     */
    'surface_index': uint32;
}
/**
 *
 * Applies to variant case `copy-entity-settings`
 */
interface UndoRedoActionCopyEntitySettings extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'copy-entity-settings';
    'entity_with_previous_settings'?: BlueprintEntity;
    /**
     * The surface of the entity the settings were pasted onto.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the entity the settings were pasted onto.
     */
    'target'?: BlueprintEntity;
}
/**
 *
 * Applies to variant case `removed-entity`
 */
interface UndoRedoActionRemovedEntity extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'removed-entity';
    /**
     * The equipment for the equipment grid if any.
     */
    'grid'?: UndoRedoEquipment[];
    /**
     * The items that the entity will request when revived, if there are any. It's a mapping of prototype names to amounts. Not present for entities the game can't restore, like trees or rocks.
     */
    'insert_plan'?: BlueprintInsertPlan[];
    /**
     * The schedule of the entity, if it has one. Only relevant for locomotives. Not present for entities the game can't restore, like trees or rocks.
     */
    'schedule'?: BlueprintSchedule;
    /**
     * The surface from which the entity was removed. Not present for entities the game can't restore, like trees or rocks.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the removed entity.
     */
    'target': BlueprintEntity;
}
/**
 *
 * Applies to variant case `removed-tile`
 */
interface UndoRedoActionRemovedTile extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'removed-tile';
    /**
     * The position of the removed tile.
     */
    'position': TilePosition;
    /**
     * The prototype name of the removed tile.
     */
    'previous_tile': string;
    /**
     * The surface from which the tile was removed.
     */
    'surface_index': uint32;
}
/**
 *
 * Applies to variant case `rotated-entity`
 */
interface UndoRedoActionRotatedEntity extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'rotated-entity';
    /**
     * The direction of the entity before upgrading.
     */
    'original_direction': defines.direction;
    'original_mirroring': boolean;
    /**
     * The surface of the rotated entity.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the rotated entity.
     */
    'target': BlueprintEntity;
}
/**
 *
 * Applies to variant case `upgraded-entity`
 */
interface UndoRedoActionUpgradedEntity extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'upgraded-entity';
    /**
     * The prototype name of the upgraded entity.
     */
    'original_name': string;
    /**
     * The quality prototype name of the entity before upgrading.
     */
    'original_quality_name': string;
    /**
     * The surface of the upgraded entity.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the upgraded entity.
     */
    'target': BlueprintEntity;
}
/**
 *
 * Applies to variant case `upgraded-modules`
 */
interface UndoRedoActionUpgradedModules extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'upgraded-modules';
    /**
     * The modules present in the target before the upgrade.
     */
    'modules_before': BlueprintInsertPlan;
    /**
     * The surface of the upgraded entity.
     */
    'surface_index'?: uint32;
    /**
     * The specification of the upgraded entity.
     */
    'target': BlueprintEntity;
}
/**
 *
 * Applies to variant case `wire-added`
 */
interface UndoRedoActionWireAdded extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'wire-added';
    'a': BlueprintWireEnd;
    'b': BlueprintWireEnd;
}
/**
 *
 * Applies to variant case `wire-removed`
 */
interface UndoRedoActionWireRemoved extends BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    'type': 'wire-removed';
    'a': BlueprintWireEnd;
    'b': BlueprintWireEnd;
}
interface UndoRedoEquipment {
    id: EquipmentWithQualityID;
    position: EquipmentPosition;
    settings: UndoRedoEquipmentSettings;
}
interface UndoRedoEquipmentSettings {
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    power_production?: double;
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    power_usage?: double;
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    buffer_size?: double;
    /**
     * Only used for equipment of type `"generator-equipment"` that has a burner energy source.
     */
    burner_fuel_inventory?: BlueprintInventoryWithFilters;
}
interface UnitAISettings {
    /**
     * If enabled, units that repeatedly fail to succeed at commands will be destroyed.
     */
    destroy_when_commands_fail: boolean;
    /**
     * If enabled, units that have nothing else to do will attempt to return to a spawner.
     */
    allow_try_return_to_spawner: boolean;
    /**
     * If enabled, units will try to separate themselves from nearby friendly units.
     */
    do_separation: boolean;
    /**
     * Must be between -8 and 8.
     */
    path_resolution_modifier: int8;
    strafe_settings?: PrototypeStrafeSettings;
    /**
     * The amount of slots in a unit group this unit takes up. For example, a unit with `groupingSize` of 2 will count as 2 normal-sized units when filling up a unit group. Must be greater than 0.
     */
    size_in_group: float;
    /**
     * If enabled, the unit is permitted to join attack groups.
     */
    join_attacks: boolean;
}
interface UnitGroupMapSettings {
    /**
     * The minimum amount of time in ticks a group will spend gathering before setting off. The actual time is a random time between the minimum and maximum times. Defaults to `3 600` ticks.
     */
    min_group_gathering_time: uint32;
    /**
     * The maximum amount of time in ticks a group will spend gathering before setting off. The actual time is a random time between the minimum and maximum times. Defaults to `10*3 600=36 000` ticks.
     */
    max_group_gathering_time: uint32;
    /**
     * After gathering has finished, the group is allowed to wait this long in ticks for delayed members. New members are not accepted anymore however. Defaults to `2*3 600=7 200` ticks.
     */
    max_wait_time_for_late_members: uint32;
    /**
     * The minimum group radius in tiles. The actual radius is adjusted based on the number of members. Defaults to `5.0`.
     */
    min_group_radius: double;
    /**
     * The maximum group radius in tiles. The actual radius is adjusted based on the number of members. Defaults to `30.0`.
     */
    max_group_radius: double;
    /**
     * The maximum speed a percentage of its regular speed that a group member can speed up to when catching up with the group. Defaults to `1.4`, or 140%.
     */
    max_member_speedup_when_behind: double;
    /**
     * The minimum speed a percentage of its regular speed that a group member can slow down to when ahead of the group. Defaults to `0.6`, or 60%.
     */
    max_member_slowdown_when_ahead: double;
    /**
     * The minimum speed as a percentage of its maximum speed that a group will slow down to so members that fell behind can catch up. Defaults to `0.3`, or 30%.
     */
    max_group_slowdown_factor: double;
    /**
     * When a member of a group falls back more than this factor times the group radius, the group will slow down to its `max_group_slowdown_factor` speed to let them catch up. Defaults to `3`.
     */
    max_group_member_fallback_factor: double;
    /**
     * When a member of a group falls back more than this factor times the group radius, it will be dropped from the group. Defaults to `10`.
     */
    member_disown_distance: double;
    tick_tolerance_when_member_arrives: uint32;
    /**
     * The maximum number of automatically created unit groups gathering for attack at any time. Defaults to `30`.
     */
    max_gathering_unit_groups: uint32;
    /**
     * The maximum number of members for an attack unit group. This only affects automatically created unit groups, manual groups created through the API are unaffected. Defaults to `200`.
     */
    max_unit_group_size: uint32;
}
interface UnitSpawnDefinition {
    /**
     * Prototype name of the unit that would be spawned.
     */
    unit: string;
    /**
     * The points at which to spawn the unit.
     */
    spawn_points: SpawnPointDefinition[];
}
interface UnlockableID {
    type: UnlockableIDType;
    /**
     * Name of a prototype as defined by `type`. Only used if the type is one of `"space-location"`, `"recipe"`, `"quality"`, `"item"`, `"entity"`, `"fluid"`, `"asteroid-chunk"`, `"tile"`, `"ammo-category"`
     */
    name?: string;
}
type UnlockableIDType = 'space-location' | 'recipe' | 'quality' | 'item' | 'entity' | 'fluid' | 'asteroid-chunk' | 'tile' | 'ammo-category' | 'mining-with-fluid' | 'space-platform-unlocked' | 'space-platforms-buildable' | 'space-platform-travel' | 'asteroid-collectors' | 'silo-unlocked' | 'starter-packs-available' | 'thrusters-available' | 'capture-robots-available';
interface UpgradeMapperDestination {
    type: 'item' | 'entity';
    /**
     * Name of the item or entity.
     */
    name?: string;
    /**
     * Name of the quality prototype.
     */
    quality?: string;
    /**
     * When upgrading modules, this defines the maximum number of this module to be installed in the destination entity. `0` or `nil` means no limit.
     */
    module_limit?: uint16;
    /**
     * When upgrading entities, this defines explicit modules to be installed in the destination entity. Lists empty slots as `{}`.
     */
    module_slots?: BlueprintItemIDAndQualityIDPair[];
}
interface UpgradeMapperSource {
    type: 'item' | 'entity';
    /**
     * Name of the item or entity.
     */
    name?: string;
    /**
     * Name of the quality prototype.
     */
    quality?: string;
    /**
     * The quality comparison type.
     */
    comparator?: ComparatorString;
    /**
     * When upgrading modules, this defines the specific entities to apply the upgrade to. `nil` applies it to all entities.
     */
    module_filter?: EntityIDFilter;
}
/**
 * Constants used by the game that are not specific to certain prototypes. See {@link utility-constants.lua | https://github.com/wube/factorio-data/blob/master/core/prototypes/utility-constants.lua} for the values used by the base game.
 *
 * Note that this is actually implemented as a {@link LuaCustomTable | runtime:LuaCustomTable}, not a regular table.
 */
interface UtilityConstants {
    /**
     * Chart means map and minimap.
     */
    chart: ChartUtilityConstants;
    /**
     * The base game uses more entries here that are applied via the `ammo-category.lua` file.
     */
    bonus_gui_ordering: BonusUtilityConstants;
    map_editor: EditorUtilityConstants;
    entity_button_background_color: Color;
    build_preview_tints: BuildPreviewTints;
    building_no_tint: Color;
    /**
     * Tall entities will be tinted with this value when "Hide tall entities" mode is active.
     */
    tall_entity_tint: Color;
    /**
     * All trivial smoke will be tinted with this value when "Hide tall entities" mode is active.
     */
    tall_entity_smoke_tint: Color;
    underground_belt_max_distance_tint: Color;
    underground_pipe_max_distance_tint: Color;
    ghost_shader_tint: GhostTintSet;
    ghost_shaderless_tint: GhostTintSet;
    ghost_shimmer_settings: GhostShimmerConfig;
    probability_product_count_tint: Color;
    ghost_product_count_tint: Color;
    zero_count_value_tint: Color;
    equipment_default_background_color: Color;
    equipment_default_background_border_color: Color;
    equipment_default_grabbed_background_color: Color;
    equipment_disabled_background_tint: Color;
    equipment_disabled_tint: Color;
    turret_range_visualization_color: Color;
    capsule_range_visualization_color: Color;
    agricultural_range_visualization_color: Color;
    artillery_range_visualization_color: Color;
    gui_remark_color: Color;
    gui_search_match_foreground_color: Color;
    gui_search_match_background_color: Color;
    default_player_force_color: Color;
    default_enemy_force_color: Color;
    default_other_force_color: Color;
    deconstruct_mark_tint: Color;
    rail_planner_count_button_color: Color;
    count_button_size: int32;
    logistic_gui_unselected_network_highlight_tint: Color;
    logistic_gui_selected_network_highlight_tint: Color;
    chart_search_highlight: Color;
    selected_chart_search_highlight: Color;
    max_logistic_filter_count: LogisticFilterIndex;
    /**
     * Will be clamped to the range [1, 100].
     */
    select_group_row_count: uint8;
    /**
     * Will be clamped to the range [1, 100].
     */
    select_slot_row_count: uint8;
    /**
     * Will be clamped to the range [2, 100].
     */
    logistic_slots_per_row: uint8;
    /**
     * Will be clamped to the range [1, 100].
     */
    crafting_queue_slots_per_row: uint8;
    /**
     * Will be clamped to the range [2, 100].
     */
    blueprint_big_slots_per_row: uint8;
    /**
     * Will be clamped to the range [2, 100].
     */
    blueprint_small_slots_per_row: uint8;
    /**
     * Will be clamped to the range [1, 100].
     */
    inventory_width: uint8;
    /**
     * Will be clamped to the range [1, 100].
     */
    module_inventory_width: uint8;
    /**
     * Will be clamped to the range [1, 100].
     */
    trash_inventory_width: uint8;
    max_terrain_building_size: uint8;
    small_area_size: float;
    medium_area_size: float;
    large_area_size: float;
    huge_area_size: float;
    huge_platform_animation_sound_area: float;
    small_blueprint_area_size: float;
    medium_blueprint_area_size: float;
    large_blueprint_area_size: float;
    enabled_recipe_slot_tint: Color;
    disabled_recipe_slot_tint: Color;
    disabled_recipe_slot_background_tint: Color;
    forced_enabled_recipe_slot_background_tint: Color;
    rail_segment_colors: Color[];
    /**
     * The table with `name = "default"` must exist and be the first member of the array.
     */
    player_colors: PlayerColorData[];
    server_command_console_chat_color: Color;
    script_command_console_chat_color: Color;
    default_alert_icon_scale: float;
    default_alert_icon_shift_by_type?: Record<string, Vector>;
    default_alert_icon_scale_by_type?: Record<string, float>;
    /**
     * If not set, defaults to `true` when modded and `false` when vanilla.
     */
    merge_bonus_gui_production_bonuses?: boolean;
    daytime_color_lookup: DaytimeColorLookupTable;
    frozen_color_lookup: ColorLookupTable;
    default_platform_surface_render_parameters: SurfaceRenderParameters;
    drop_item_radius: double;
    checkerboard_white: Color;
    checkerboard_black: Color;
    item_outline_color: Color;
    item_outline_radius: float;
    item_outline_inset: float;
    item_outline_sharpness: float;
    item_default_random_tint_strength: Color;
    spawner_evolution_factor_health_modifier: float;
    /**
     * There must be one array item with a threshold of `0`.
     */
    item_health_bar_colors: ItemHealthColorData[];
    item_ammo_magazine_left_bar_color: Color;
    item_tool_durability_bar_color: Color;
    filter_outline_color: Color;
    icon_shadow_radius: float;
    icon_shadow_inset: float;
    icon_shadow_sharpness: float;
    icon_shadow_color: Color;
    clipboard_history_size: uint32;
    recipe_step_limit: uint32;
    manual_rail_building_reach_modifier: double;
    train_temporary_stop_wait_time: uint32;
    train_time_wait_condition_default: uint32;
    train_inactivity_wait_condition_default: uint32;
    /**
     * The strings are entity types.
     */
    default_trigger_target_mask_by_type?: Record<string, TriggerTargetMask>;
    unit_group_pathfind_resolution: int8;
    unit_group_max_pursue_distance: double;
    dynamic_recipe_overload_factor: double;
    minimum_recipe_overload_multiplier: uint32;
    maximum_recipe_overload_multiplier: uint32;
    entity_renderer_search_box_limits: EntityRendererSearchBoxLimits;
    /**
     * Can be set to anything from range 0 to 255, but larger values will be clamped to 160. Setting it to larger values can have performance impact (growing geometrically).
     */
    light_renderer_search_distance_limit: uint8;
    far_away_chunk_generation_radius: uint8;
    tree_leaf_distortion_strength_far: Vector;
    tree_leaf_distortion_distortion_far: Vector;
    tree_leaf_distortion_speed_far: Vector;
    tree_leaf_distortion_strength_near: Vector;
    tree_leaf_distortion_distortion_near: Vector;
    tree_leaf_distortion_speed_near: Vector;
    tree_shadow_roughness: float;
    tree_shadow_speed: float;
    missing_preview_sprite_location: string;
    main_menu_background_image_location: string;
    /**
     * The strings represent the names of the simulations.
     */
    main_menu_simulations?: Record<string, SimulationDefinition>;
    main_menu_background_vignette_intensity: float;
    main_menu_background_vignette_sharpness: float;
    feedback_screenshot_subfolder_name: string;
    feedback_screenshot_file_name: string;
    default_scorch_mark_color: Color;
    color_filters?: ColorFilterData[];
    clear_cursor_volume_modifier: float;
    weapons_in_simulation_volume_modifier: float;
    explosions_in_simulation_volume_modifier: float;
    enemies_in_simulation_volume_modifier: float;
    low_energy_robot_estimate_multiplier: double;
    asteroid_spawning_offset: SimpleBoundingBox;
    asteroid_fading_range: float;
    /**
     * Asteroid damage will be multiplied by this value when space platform speed is zero and will linearly increase until asteroid_spawning_with_random_orientation_max_speed is reached.
     */
    asteroid_min_damage_modifier: float;
    /**
     * In km per tick.
     */
    asteroid_spawning_with_random_orientation_max_speed: double;
    asteroid_position_offset_to_speed_coefficient: double;
    asteroid_collector_navmesh_refresh_tick_interval: uint32;
    asteroid_collector_blockage_update_tile_distance: uint32;
    asteroid_collector_max_nurbs_control_point_separation: double;
    asteroid_collector_static_head_swing_strength_scale: float;
    asteroid_collector_static_head_swing_segment_count: uint32;
    /**
     * Variables: `speed, thrust, weight, width, height`
     */
    space_platform_acceleration_expression: MathExpression;
    space_platform_relative_speed_factor: double;
    space_platform_starfield_movement_vector: Vector;
    space_platform_max_size: SimpleBoundingBox;
    /**
     * Determines how fast space platforms will send items in drop slots to the surface. Each item type has its own cooldown.
     */
    space_platform_dump_cooldown: uint32;
    /**
     * Delay after manual transfer until space platform sends items in drop slots to the surface. Overrides remaining space_platform_dump_cooldown in this instance.
     */
    space_platform_manual_dump_cooldown: uint32;
    /**
     * Space platform remembers relative speed range which asteroids use while it moves. When the range is larger than the specified deviation, the platform will start updating cached trajectories of all asteroid chunks over multiple ticks.
     */
    space_platform_max_relative_speed_deviation_for_asteroid_chunks_update: float;
    /**
     * How many asteroid chunks should be processed per tick, see {@link space_platform_max_relative_speed_deviation_for_asteroid_chunks_update | prototype:UtilityConstants::space_platform_max_relative_speed_deviation_for_asteroid_chunks_update}.
     */
    space_platform_asteroid_chunk_trajectory_updates_per_tick: uint32;
    default_item_weight: Weight;
    /**
     * Used for "Rocket capacity" item tooltip and for comparing rocket silo lift weight in GUI to this value.
     */
    default_rocket_lift_weight: Weight;
    factoriopedia_recycling_recipe_categories: RecipeCategoryID[];
    /**
     * The default value of {@link FluidBox::max_pipeline_extent | prototype:FluidBox::max_pipeline_extent}.
     */
    default_pipeline_extent: double;
    /**
     * Must contain arrival and departure with {@link procession_style | prototype:ProcessionPrototype::procession_style} containing 0.
     */
    default_platform_procession_set: ProcessionSet;
    /**
     * Must contain arrival and departure with {@link procession_style | prototype:ProcessionPrototype::procession_style} containing 0.
     */
    default_planet_procession_set: ProcessionSet;
    /**
     * Radius of area where cargo pods won't land.
     */
    landing_area_clear_zone_radius: float;
    /**
     * Max radius where cargo pods will land.
     */
    landing_area_max_radius: float;
    lightning_attractor_collection_range_color: Color;
    lightning_attractor_protection_range_color: Color;
    landing_squash_immunity: MapTick;
    /**
     * Silently clamped to be between 1 tick and 5 minutes (`5 * 60 * 60` ticks).
     */
    ejected_item_lifetime: MapTick;
    /**
     * Silently clamped to be between 0 and 1/60.
     */
    ejected_item_speed: double;
    /**
     * Silently clamped to be between 0 and 0.99.
     */
    ejected_item_direction_variation: double;
    /**
     * Silently clamped to be between 0 and 1.
     */
    ejected_item_friction: double;
    train_visualization: TrainVisualizationConstants;
    /**
     * The strings can be entity types or custom strings.
     */
    default_collision_masks: Record<string, CollisionMask>;
    show_chunk_components_collision_mask: CollisionMask;
    building_collision_mask: CollisionMask;
    water_collision_mask: TileCollisionMask;
    ghost_layer: CollisionLayerID;
    train_pushed_by_player_max_speed: double;
    train_pushed_by_player_max_acceleration: double;
    train_pushed_by_player_ignores_friction: boolean;
    /**
     * Must be >= 1.
     */
    tooltip_monitor_edge_border: int32;
    /**
     * Must be >= 1.
     */
    flying_text_ttl: int32;
    train_path_finding: TrainPathFinderConstants;
    /**
     * Will be clamped to a positive number, starting at 0.
     */
    freezing_temperature: double;
    train_on_elevated_rail_shadow_shift_multiplier: Vector;
    /**
     * Must be >= 1.
     */
    max_belt_stack_size: uint8;
    /**
     * Must be >= 1.
     */
    inserter_hand_stack_items_per_sprite: ItemCountType;
    /**
     * Must be >= 1.
     */
    inserter_hand_stack_max_sprites: ItemCountType;
    remote_view_LPF_min_cutoff_frequency: float;
    remote_view_LPF_max_cutoff_frequency: float;
    space_LPF_min_cutoff_frequency: float;
    space_LPF_max_cutoff_frequency: float;
    /**
     * Silently clamped to be between 0 and 1.
     */
    walking_sound_count_reduction_rate: float;
    /**
     * Silently clamped to be between 0 and 1.
     */
    moving_sound_count_reduction_rate: float;
    environment_sounds_transition_fade_in_ticks: uint32;
    sound_fade_ticks: uint32;
    starmap_orbit_default_color: Color;
    starmap_orbit_hovered_color: Color;
    starmap_orbit_clicked_color: Color;
    starmap_orbit_disabled_color: Color;
    /**
     * The number of ticks to show a segmented unit's health bar after fully regenerating.
     */
    time_to_show_full_health_bar: MapTick;
    /**
     * Layer within `ground-natural` {@link tile render layer | prototype:TileRenderLayer} group, before which terrain lightmap alpha channel is copied into water mask. Decals, which need to be masked by water should have their {@link DecorativePrototype::tile_layer | prototype:DecorativePrototype::tile_layer} set to only slightly larger value than `capture_water_mask_at_layer`, to avoid risk of undefined behavior caused by rendering tiles into layers between `capture_water_mask_at_layer` and decal's `tile_layer`.
     */
    capture_water_mask_at_layer: uint8;
    logistic_robots_use_busy_robots_queue: boolean;
    construction_robots_use_busy_robots_queue: boolean;
    quality_selector_dropdown_threshold: uint8;
    /**
     * Cap for how many steps of quality the output of something (miner/crafter) may be higher than the input (resource/ingredients). Must be >= 1.
     */
    maximum_quality_jump: uint8;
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
 * A vector is a two-element array or dictionary containing the `x` and `y` components. The game will always provide the array format. Positive x goes east, positive y goes south.
 * @example ```
right = {1.0, 0.0}
```
 */
type Vector = {
    x: float;
    y: float;
} | [
    float,
    float
];
/**
 * Reading this always returns the table with the named keys.
 *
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
interface VehicleAutomaticTargetingParameters {
    auto_target_without_gunner: boolean;
    auto_target_with_gunner: boolean;
}
/**
 * The text is aligned so that the target position is at the given side of the text.
 *
 * For example, `"top"` aligned text means the top of the text is at the target position. Or in other words, the target is at the top of the text.
 */
type VerticalTextAlign = 'top' | 'middle' | 'baseline' | 'bottom';
/**
 * A virtual signal prototype may be specified in one of two ways.
 */
type VirtualSignalID = /**
 * The virtual signal prototype.
 */
LuaVirtualSignalPrototype | /**
 * The prototype name.
 */
string;
interface VirtualSignalPrototypeFilter {
    /**
     * The condition to filter on.
     */
    filter: 'hidden' | 'hidden-in-factoriopedia' | 'is-parameter' | 'special-signal';
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    mode?: 'or' | 'and';
    /**
     * Inverts the condition. Default is `false`.
     */
    invert?: boolean;
}
interface WaitCondition {
    type: WaitConditionType;
    /**
     * Specifies how this condition is to be compared with the preceding conditions in the corresponding `wait_conditions` array. Always present when reading, defaults to `"and"` when writing.
     */
    compare_type?: 'and' | 'or';
    /**
     * Number of ticks to wait when `type` is `"time"`, or number of ticks of inactivity when `type` is `"inactivity"`.
     */
    ticks?: uint32;
    /**
     * This is a CircuitCondition and only present when `type` is `"item_count"`, `"circuit"`, `"fluid_count"`, `"fuel_item_count_all"`, or `"fuel_item_count_any"`, and a circuit condition is configured. This is a BlueprintItemIDAndQualityIDPair and only present when `type` is `"request_satisfied"` or `"request_not_satisfied"`
     */
    condition?: CircuitCondition | BlueprintItemIDAndQualityIDPair;
    /**
     * Name of the space location. Only present when `type` is "`any_planet_import_zero`" and a planet is configured.
     */
    planet?: string;
    /**
     * Name of the station. Only present when `type` is "`specific_destination_full`", "`specific_destination_not_full`", "`at_station`", or "`not_at_station`", and a station is configured.
     */
    station?: string;
    /**
     * Amount of damage to take when `type` is `"damage_taken"`.
     */
    damage?: uint32;
}
/**
 * Type of a {@link WaitCondition | runtime:WaitCondition}.
 */
type WaitConditionType = 'time' | 'full' | 'empty' | 'not_empty' | 'item_count' | 'circuit' | 'inactivity' | 'robots_inactive' | 'fluid_count' | 'passenger_present' | 'passenger_not_present' | 'fuel_item_count_all' | 'fuel_item_count_any' | 'fuel_full' | 'destination_full_or_no_path' | 'request_satisfied' | 'request_not_satisfied' | 'all_requests_satisfied' | 'any_request_not_satisfied' | 'any_request_zero' | 'any_planet_import_zero' | 'specific_destination_full' | 'specific_destination_not_full' | 'at_station' | 'not_at_station' | 'damage_taken';
interface WallBlueprintControlBehavior {
    input_networks?: CircuitNetworkSelection;
    output_networks?: CircuitNetworkSelection;
    circuit_open_gate: boolean;
    circuit_read_sensor: boolean;
    output_signal?: SignalID;
    circuit_condition: CircuitCondition;
}
/**
 * Weight of an object. The weight is stored as a fixed-size 64 bit integer, with 16 bits reserved for decimal precision, meaning the smallest value step is `1/2^16`.
 */
type Weight = double;
interface WireConnection {
    target: LuaWireConnector;
    /**
     * Defaults to `defines.wire_origin.player`.
     */
    origin?: defines.wire_origin;
}
interface WorkerRobotOrder {
    /**
     * The type of the order.
     */
    type: defines.robot_order_type;
    /**
     * The target of the order.
     */
    target?: LuaEntity;
    /**
     * The item to place if relevant.
     */
    item_to_place?: ItemWithQualityCount;
    /**
     * The secondary target of the upgrade order.
     */
    secondary_target?: LuaEntity;
    /**
     * The cliff explosive for the cliff explode job.
     */
    cliff_explosive_id?: LuaItemPrototype;
    /**
     * The target item of the pickup or deliver order.
     */
    target_item?: ItemIDAndQualityIDPair;
    /**
     * The target count of the pickup or deliver order.
     */
    target_count?: ItemCountType;
}
/**
 * A set of limitations for the player zoom level.
 * @example ```
{
  closest = { zoom = 4 },
  furthest = { zoom = 1 / 16 },
  furthest_game_view = { distance = 200, max_distance = 400 }
}
```
 */
interface ZoomLimits {
    /**
     * The closest zoom level that the player's current controller can have. If not defined when overwriting {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    closest?: ZoomSpecification;
    /**
     * The furthest zoom level that the player's current controller can have. If for any reason the `furthest` limit is closer than `closest`, then the player's zoom will be locked to the closer of the two values. If not defined when overwriting {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    furthest?: ZoomSpecification;
    /**
     * The furthest zoom level at which the engine will render the game view. Zoom levels further than this limit will render using chart (map) view. Set this to the same value as `furthest` to force the game view at all zoom levels. Set this to some value closer than `closest` to force chart view at all zoom levels. If not defined when overwriting {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer::zoom_limits | runtime:LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    furthest_game_view?: ZoomSpecification;
}
/**
 * A table specifying a fixed or dynamically-computed zoom level using one of the supported methods. Used by {@link ZoomLimits | runtime:ZoomLimits}.
 *
 * Method 1 only uses the `zoom` field. The zoom level is fixed and will not change at runtime. Directly correlates to the perceived size of objects in the game world.
 *
 * Method 2 only uses `distance` and optionally `max_distance`. The zoom level is computed dynamically based on the player's window dimensions and aspect ratio. This method is ideal for limiting how far the player can see.
 *
 * If there is ambiguity in which method should be used (i.e. both `zoom` and `distance` fields are provided), an error will be thrown during parsing.
 * @example ```
-- Method 1: Specify a fixed zoom level.
{ zoom = 3.0 }

-- Method 2: Specify a dynamic zoom level based on the window dimensions.
{ distance = 200, max_distance = 500 }
```
 */
interface ZoomSpecification {
    /**
     * A fixed zoom level. Must be a positive value. 1.0 is the default zoom level. Mutually exclusive with `distance`.
     */
    zoom?: double;
    /**
     * The number of game tiles across the horizontal axis at the game's default 16:9 aspect ratio. Must be a positive number. This specification is designed to comfortably accommodate displays with extreme aspect ratios such as ultra-wide monitors. The exact zoom level is calculated dynamically as follows. For aspect ratios between 16:9 and 9:16, the zoom level is computed so that `distance` number of tiles are visible along the game window's longer axis. For aspect ratios between 16:9 and 1:1, this is the window's width. For aspect ratios between 1:1 and 9:16, this is the window's height. For aspect ratios greater than 16:9 or smaller than 9:16, then the zoom level is actually computed so that `distance * 9 / 16` number of tiles are visible along the game window's shorter axis. So for aspect ratios greater than 16:9, this is the window's height. For aspect ratios smaller than 9:16, this is the window's height. Mutually exclusive with `zoom`. Used with `max_distance`.
     */
    distance?: double;
    /**
     * The absolute maximum number of game tiles permitted along the window's longest axis, setting a hard limit on how far a player can see by simply manipulating the game window. Must be a positive number. Values greater than the default may allow players to see un-generated chunks while exploring. The "closest" zoom level calculated from `distance` and `max_distance` is always used. Optionally used with `distance`. Defaults to `500`.
     */
    max_distance?: double;
}
/**
 * A double-precision floating-point number. This is the same data type as all Lua numbers use.
 */
type double = number;
/**
 * A floating-point number. This is a single-precision floating point number. Whilst Lua only uses double-precision numbers, when a function takes a float, the game engine will immediately convert the double-precision number to single-precision.
 */
type float = number;
/**
 * 16 bit signed integer. Possible values are `-32 768` to `32 767`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `int16` will floor the given double.
 */
type int16 = number;
/**
 * 32-bit signed integer. Possible values are `-2 147 483 648` to `2 147 483 647`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `int` will floor the given double.
 */
type int32 = number;
/**
 * 8-bit signed integer. Possible values are `-128` to `127`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `int8` will floor the given double.
 */
type int8 = number;
/**
 * Nil is the type of the value `nil`, whose main property is to be different from any other value. It usually represents the absence of a useful value.
 */
type nil = null;
/**
 * Tables are enclosed in curly brackets, like this `{}`.
 *
 * Throughout the API docs, the terms "array" and "dictionary" are used. These are fundamentally just {@link Lua tables | https://www.lua.org/pil/2.5.html}, but have a limitation on which kind of table keys can be used. An array is a table that uses continuous integer keys starting at `1`, while a dictionary can use numeric or string keys in any order or combination.
 */
type table = Table;
/**
 * 16-bit unsigned integer. Possible values are `0` to `65 535`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `uint16` will floor the given double.
 */
type uint16 = number;
/**
 * 32-bit unsigned integer. Possible values are `0` to `4 294 967 295`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `uint` will floor the given double.
 */
type uint32 = number;
/**
 * 64-bit unsigned integer. Possible values are `0` to `18 446 744 073 709 551 615`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `uint64` will floor the given double.
 */
type uint64 = number;
/**
 * 8-bit unsigned integer. Possible values are `0` to `255`.
 *
 * Since Lua 5.2 only uses doubles, any API that asks for `uint8` will floor the given double.
 */
type uint8 = number;

}