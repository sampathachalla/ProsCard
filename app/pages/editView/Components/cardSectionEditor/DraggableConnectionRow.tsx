import Animated, { type SharedValue, useSharedValue, runOnJS, useAnimatedStyle } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { CONNECTION_ROW_DRAG_STEP } from '../../Config/cardSectionEditorConfig';

export function DraggableConnectionRow({
  activeDragIndex,
  children,
  dragOffsetY,
  index,
  itemCount,
  onMove,
}: {
  activeDragIndex: SharedValue<number>;
  children: React.ReactNode;
  dragOffsetY: SharedValue<number>;
  index: number;
  itemCount: number;
  onMove: (from: number, to: number) => void;
}) {
  const translationY = useSharedValue(0);
  const dragging = useSharedValue(false);
  const dragStartIndex = useSharedValue(index);
  const lastDestination = useSharedValue(index);

  const triggerDragStartHaptic = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  };

  const triggerPositionHaptic = () => {
    Haptics.selectionAsync().catch(() => {});
  };

  const gesture = Gesture.Pan()
    .activateAfterLongPress(350)
    .onStart(() => {
      dragging.value = true;
      dragStartIndex.value = index;
      lastDestination.value = index;
      // Reanimated shared values are intentionally mutable inside UI-thread worklets.
      // eslint-disable-next-line react-hooks/immutability
      activeDragIndex.value = index;
      // eslint-disable-next-line react-hooks/immutability
      dragOffsetY.value = 0;
      runOnJS(triggerDragStartHaptic)();
    })
    .onUpdate((event) => {
      // eslint-disable-next-line react-hooks/immutability
      dragOffsetY.value = event.translationY;
      // Use a deliberate 75% boundary: responsive to the finger without
      // repeatedly swapping around the midpoint.
      const rowProgress = event.translationY / CONNECTION_ROW_DRAG_STEP;
      const offset = rowProgress >= 0 ? Math.floor(rowProgress + 0.25) : Math.ceil(rowProgress - 0.25);
      const destination = Math.max(0, Math.min(itemCount - 1, dragStartIndex.value + offset));
      if (destination !== lastDestination.value) {
        lastDestination.value = destination;
        runOnJS(triggerPositionHaptic)();
      }
      translationY.value = event.translationY;
    })
    .onFinalize(() => {
      const rowProgress = dragOffsetY.value / CONNECTION_ROW_DRAG_STEP;
      const offset = Math.round(rowProgress);
      const destination = Math.max(0, Math.min(itemCount - 1, dragStartIndex.value + offset));
      if (destination !== dragStartIndex.value) {
        runOnJS(onMove)(dragStartIndex.value, destination);
      }
      translationY.value = 0;
      // eslint-disable-next-line react-hooks/immutability
      dragOffsetY.value = 0;
      // eslint-disable-next-line react-hooks/immutability
      activeDragIndex.value = -1;
      dragging.value = false;
    });

  const animatedStyle = useAnimatedStyle(() => ({
    elevation: dragging.value ? 8 : 0,
    opacity: dragging.value ? 0.94 : 1,
    shadowOpacity: dragging.value ? 0.18 : 0,
    transform: [{ scale: dragging.value ? 1.02 : 1 }, { translateY: translationY.value }],
    zIndex: dragging.value ? 20 : 0,
  }));

  const placeholderStyle = useAnimatedStyle(() => ({
    borderWidth: activeDragIndex.value === index ? 2 : 0,
    opacity: activeDragIndex.value === index ? 1 : 0,
  }));

  const siblingShiftStyle = useAnimatedStyle(() => {
    const activeIndex = activeDragIndex.value;
    if (activeIndex < 0 || index === activeIndex) return { transform: [{ translateY: 0 }] };

    const dragY = dragOffsetY.value;
    if (dragY > 0 && index > activeIndex) {
      const distanceFromActive = index - activeIndex - 1;
      const progress = Math.max(0, Math.min(CONNECTION_ROW_DRAG_STEP, dragY - distanceFromActive * CONNECTION_ROW_DRAG_STEP));
      return { transform: [{ translateY: -progress }] };
    }

    if (dragY < 0 && index < activeIndex) {
      const distanceFromActive = activeIndex - index - 1;
      const progress = Math.max(0, Math.min(CONNECTION_ROW_DRAG_STEP, -dragY - distanceFromActive * CONNECTION_ROW_DRAG_STEP));
      return { transform: [{ translateY: progress }] };
    }

    return { transform: [{ translateY: 0 }] };
  });

  return (
    <Animated.View style={[{ position: 'relative' }, siblingShiftStyle]}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={[{ position: 'relative' }, animatedStyle]}>
          {children}
          <Animated.View
            style={[
              {
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 8,
                left: 0,
                borderColor: '#3b82f6',
                borderRadius: 12,
                borderStyle: 'dashed',
                backgroundColor: 'rgba(59, 130, 246, 0.06)',
                pointerEvents: 'none',
              },
              placeholderStyle,
            ]}
          />
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}
