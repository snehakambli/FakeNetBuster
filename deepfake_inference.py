import argparse, json
from deepfake_detector import DeepfakeDetector  # import your model class/module

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--image', type=str)
    parser.add_argument('--video', type=str)
    args = parser.parse_args()

    detector = DeepfakeDetector('model.pt', device='cpu')
    if args.image:
        result = detector.predict_image(args.image)
        print(json.dumps(result))
    elif args.video:
        result = detector.predict_video(args.video)
        print(json.dumps(result))

if __name__ == "__main__":
    main()
